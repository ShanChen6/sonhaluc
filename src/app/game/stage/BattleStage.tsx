"use client";

// Canvas PixiJS của bàn cờ. Chỉ ĐỌC trạng thái được truyền vào và báo ô được chạm; mọi luật nằm ở src/core.
// Hình là hình tạm vẽ bằng code (khối màu, chữ viết tắt) vì thiết kế hình ảnh để sau (decisions.md).

import { useEffect, useRef } from "react";
import type { Application, Text } from "pixi.js";
import type { Grid, UnitState } from "@/core/types";

export interface StageView {
  grid: Grid;
  units: UnitState[];
  selectedId?: string;
  /** Vị trí xem trước của đơn vị đang chọn (đã chọn ô đi, chưa xác nhận). */
  previewPos?: [number, number];
  moveTiles?: Set<number>;
  attackTiles?: Set<number>;
  dangerTiles?: Set<number>;
  targetIds?: Set<string>;
  cursor?: [number, number];
  /** Phe đang đi: chỉ làm mờ đơn vị đã hành động của phe này. */
  phase?: "player" | "enemy";
  /** Ô có vật phẩm chưa nhặt. */
  items?: [number, number][];
  /** Ô đã ghé (vẽ mờ, có dấu tích). */
  visited?: [number, number][];

  /** Trận đêm: ô nằm ngoài tầm nhìn của quân ta (vẽ tối). Đơn vị địch ở đó đã bị lọc khỏi `units`. */
  fogTiles?: Set<number>;
}

interface Props {
  view: StageView;
  onTile: (x: number, y: number) => void;
  /** Chuột lướt qua một ô (con trỏ ô đi theo chuột). */
  onHover?: (x: number, y: number) => void;
  /** Vị trí bàn cờ trên khung (cỡ ô, góc trên trái) mỗi khi đổi: để đặt menu cạnh ô. */
  onLayout?: (l: BoardLayout) => void;
}

export interface BoardLayout {
  size: number;
  ox: number;
  oy: number;
}

// Màu tạm theo bảng "giấy dó – nét mực" (art-direction.md); bảng màu chính thức chốt ở M2.
const TERRAIN_COLOR: Record<string, number> = {
  plain: 0xe9dcbc,
  road: 0xd6c193,
  forest: 0x8fa37a,
  hill: 0xc4a979,
  mountain: 0x8c7b6b,
  swamp: 0x9aa38a,
  "shallow-water": 0xa7c4c6,
  river: 0x6f9aa8,
  village: 0xd9b38c,
  smithy: 0xb5654a,
  fort: 0xa8876a,
  "stake-hidden": 0x6f9aa8,
  "stake-revealed": 0x8a8f86,
  mudflat: 0xb9a888,
  rampart: 0xb08f68,
  gate: 0xcfb48a,
  "gate-closed": 0x5b4636,
  cave: 0x6e6257,
  "cave-sealed": 0x8c7b6b,
  ferry: 0xbfae86,
  dike: 0xcdb98f,
  palace: 0xc9a46e,
  cliff: 0x5f5a52,
  "citadel-wall": 0x6b5444,
  reeds: 0xc9c08a,
  bridge: 0x9a7b4f,
};
const INK = 0x1f1a14;
const PLAYER = 0x2b4a6f;
const MOVE = 0x2f6fd6;
const ENEMY = 0x9b2d20;
/** Thú hoang: nâu vàng đất, khác hẳn đỏ của địch. */
const WILD = 0x7a5a1e;
/** NPC tự hành phe ta (viện binh đồng minh). */
const ALLY = 0x3f7a4a;
const GOLD = 0xc9a227;

export function shortName(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0]!.slice(0, 3);
  return words
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/**
 * Cỡ ô không thu phóng (Shan 06/12/2026): chỉ phụ thuộc cỡ màn hình, không phụ thuộc bản đồ, nên mọi chương cùng cỡ ô trên một máy.
 * Lấy theo khung chứa vừa bản đồ chuẩn 20×14 (chương nhỏ), bội số của 4, trong khoảng 40–64px. Bản đồ lớn hơn thì kéo hoặc cuộn.
 */
const TILE_MIN = 40;
const TILE_MAX = 64;
const REF_COLS = 20;
const REF_ROWS = 14;
/** Ngưỡng (px) phân biệt chạm với kéo. */
const DRAG_SLOP = 8;

export default function BattleStage({ view, onTile, onHover, onLayout }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  // Camera: pan là độ lệch (px) của bàn cờ so với vị trí căn giữa.
  const camRef = useRef({ panX: 0, panY: 0 });
  const appRef = useRef<Application | null>(null);
  const viewRef = useRef(view);
  const onTileRef = useRef(onTile);
  const onHoverRef = useRef(onHover);
  const onLayoutRef = useRef(onLayout);
  const drawRef = useRef<() => void>(() => {});
  /** Ô con trỏ ở lần vẽ trước: con trỏ đổi chỗ (bàn phím) thì cuộn cho nó lọt vào khung. */
  const lastCursorRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    viewRef.current = view;
    onTileRef.current = onTile;
    onHoverRef.current = onHover;
    onLayoutRef.current = onLayout;
    drawRef.current();
  });

  useEffect(() => {
    let cancelled = false;
    let ro: ResizeObserver | undefined;
    (async () => {
      const PIXI = await import("pixi.js");
      const host = hostRef.current;
      if (!host || cancelled) return;
      const app = new PIXI.Application();
      await app.init({ resizeTo: host, background: 0xf3ead7, antialias: true, autoDensity: true, resolution: window.devicePixelRatio || 1 });
      if (cancelled) {
        app.destroy(true);
        return;
      }
      host.appendChild(app.canvas);
      app.canvas.setAttribute("aria-label", "Bàn cờ");
      app.canvas.setAttribute("role", "img");
      appRef.current = app;

      const board = new PIXI.Container();
      const tiles = new PIXI.Graphics();
      const marks = new PIXI.Graphics();
      const units = new PIXI.Container();
      board.addChild(tiles, marks, units);
      app.stage.addChild(board);

      const fit = () => {
        const raw = Math.min(app.screen.width / REF_COLS, app.screen.height / REF_ROWS);
        return Math.max(TILE_MIN, Math.min(TILE_MAX, Math.floor(raw / 4) * 4));
      };
      let lastLayout = "";
      /** Giữ bàn cờ không trôi khỏi khung: khi to hơn khung thì mép bàn không lọt vào trong. */
      const clampPan = () => {
        const v = viewRef.current;
        const cam = camRef.current;
        const size = fit();
        const limX = Math.max(0, (size * v.grid.width - app.screen.width) / 2);
        const limY = Math.max(0, (size * v.grid.height - app.screen.height) / 2);
        cam.panX = Math.max(-limX, Math.min(limX, cam.panX));
        cam.panY = Math.max(-limY, Math.min(limY, cam.panY));
      };
      const layout = () => {
        const v = viewRef.current;
        clampPan();
        const cam = camRef.current;
        const size = fit();
        const ox = Math.floor((app.screen.width - size * v.grid.width) / 2 + cam.panX);
        const oy = Math.floor((app.screen.height - size * v.grid.height) / 2 + cam.panY);
        return { size, ox, oy };
      };
      const tileAt = (px: number, py: number) => {
        const { size, ox, oy } = layout();
        const v = viewRef.current;
        const x = Math.floor((px - ox) / size);
        const y = Math.floor((py - oy) / size);
        return x >= 0 && y >= 0 && x < v.grid.width && y < v.grid.height ? ([x, y] as const) : null;
      };
      // Chạm, kéo bằng Pointer Events trên canvas (một bộ cho chuột, bút, cảm ứng).
      const canvas = app.canvas;
      canvas.style.touchAction = "none";
      const pts = new Map<number, { x: number; y: number }>();
      let gesture: { startX: number; startY: number; panX: number; panY: number; moved: boolean } | null = null;
      const local = (e: MouseEvent) => {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      canvas.addEventListener("pointerdown", (e) => {
        canvas.setPointerCapture(e.pointerId);
        pts.set(e.pointerId, local(e));
        const p = local(e);
        const cam = camRef.current;
        if (pts.size === 1) gesture = { startX: p.x, startY: p.y, panX: cam.panX, panY: cam.panY, moved: false };
      });
      let hovered = "";
      canvas.addEventListener("pointermove", (e) => {
        if (e.pointerType === "mouse" && !gesture) {
          const h = local(e);
          const t = tileAt(h.x, h.y);
          if (t && `${t[0]},${t[1]}` !== hovered) {
            hovered = `${t[0]},${t[1]}`;
            lastCursorRef.current = hovered;
            onHoverRef.current?.(t[0], t[1]);
          }
        }
        if (!pts.has(e.pointerId) || !gesture) return;
        pts.set(e.pointerId, local(e));
        const cam = camRef.current;
        const p = local(e);
        const dx = p.x - gesture.startX;
        const dy = p.y - gesture.startY;
        if (!gesture.moved && Math.hypot(dx, dy) < DRAG_SLOP) return;
        gesture.moved = true;
        cam.panX = gesture.panX + dx;
        cam.panY = gesture.panY + dy;
        draw();
      });
      const end = (e: PointerEvent, cancelled: boolean) => {
        if (!pts.has(e.pointerId)) return;
        const p = local(e);
        pts.delete(e.pointerId);
        if (pts.size > 0) {
          // Còn ngón khác: ngón đó tiếp tục kéo từ vị trí hiện tại.
          const [rest] = [...pts.values()];
          const cam = camRef.current;
          if (rest && gesture) gesture = { startX: rest.x, startY: rest.y, panX: cam.panX, panY: cam.panY, moved: true };
          return;
        }
        if (!cancelled && gesture && !gesture.moved) {
          const t = tileAt(p.x, p.y);
          if (t) onTileRef.current(t[0], t[1]);
        }
        gesture = null;
      };
      canvas.addEventListener("pointerup", (e) => end(e, false));
      canvas.addEventListener("pointercancel", (e) => end(e, true));
      canvas.addEventListener(
        "wheel",
        (e) => {
          // Lăn chuột: cuộn bàn cờ (Shift + lăn: cuộn ngang).
          e.preventDefault();
          const cam = camRef.current;
          cam.panX -= e.shiftKey ? e.deltaY : e.deltaX;
          cam.panY -= e.shiftKey ? 0 : e.deltaY;
          draw();
        },
        { passive: false },
      );

      /** Con trỏ ô đổi chỗ (bàn phím, chọn quân): cuộn ít nhất để ô con trỏ nằm trong khung, cách mép một ô. */
      const follow = () => {
        const v = viewRef.current;
        const key = v.cursor ? `${v.cursor[0]},${v.cursor[1]}` : undefined;
        if (!v.cursor || key === lastCursorRef.current) return;
        lastCursorRef.current = key;
        const { size, ox, oy } = layout();
        const cam = camRef.current;
        const px = ox + v.cursor[0] * size;
        const py = oy + v.cursor[1] * size;
        if (px < size) cam.panX += size - px;
        else if (px + 2 * size > app.screen.width) cam.panX -= px + 2 * size - app.screen.width;
        if (py < size) cam.panY += size - py;
        else if (py + 2 * size > app.screen.height) cam.panY -= py + 2 * size - app.screen.height;
      };

      const draw = () => {
        const v = viewRef.current;
        follow();
        const { size, ox, oy } = layout();
        board.position.set(ox, oy);
        // Cho kiểm thử trình duyệt biết ô nằm đâu trên canvas.
        Object.assign(host.dataset, { size: String(size), ox: String(ox), oy: String(oy) });
        const key = `${size},${ox},${oy}`;
        if (key !== lastLayout) {
          lastLayout = key;
          onLayoutRef.current?.({ size, ox, oy });
        }

        tiles.clear();
        for (let y = 0; y < v.grid.height; y++) {
          for (let x = 0; x < v.grid.width; x++) {
            const id = v.grid.tiles[y * v.grid.width + x] ?? "plain";
            tiles.rect(x * size, y * size, size, size).fill(TERRAIN_COLOR[id] ?? 0xffffff);
            if (id === "forest" || id === "hill" || id === "mountain") {
              // Nét mực đơn giản để phân biệt địa hình khi không nhìn rõ màu.
              const cx = x * size + size / 2;
              const cy = y * size + size / 2;
              const r = size * 0.22;
              tiles.moveTo(cx - r, cy + r * 0.6).lineTo(cx, cy - r).lineTo(cx + r, cy + r * 0.6).stroke({ width: 1.5, color: INK, alpha: 0.45 });
            } else if (id === "rampart") {
              tiles.rect(x * size + 2, y * size + size * 0.4, size - 4, size * 0.2).fill({ color: INK, alpha: 0.35 });
            } else if (id === "gate" || id === "gate-closed") {
              tiles.rect(x * size + size * 0.2, y * size + size * 0.2, size * 0.6, size * 0.6).stroke({ width: 2, color: INK, alpha: 0.6 });
              if (id === "gate-closed") tiles.moveTo(x * size + size * 0.2, y * size + size * 0.5).lineTo(x * size + size * 0.8, y * size + size * 0.5).stroke({ width: 3, color: GOLD });
            } else if (id === "cave" || id === "cave-sealed") {
              tiles.circle(x * size + size / 2, y * size + size * 0.6, size * 0.22).fill({ color: INK, alpha: id === "cave" ? 0.6 : 0.15 });
            } else if (id === "palace") {
              tiles.rect(x * size + size * 0.2, y * size + size * 0.3, size * 0.6, size * 0.45).stroke({ width: 2, color: GOLD });
            } else if (id === "smithy") {
              // Lò rèn: đe và đốm lửa.
              tiles.rect(x * size + size * 0.25, y * size + size * 0.5, size * 0.5, size * 0.15).fill({ color: INK, alpha: 0.6 });
              tiles.rect(x * size + size * 0.4, y * size + size * 0.65, size * 0.2, size * 0.15).fill({ color: INK, alpha: 0.6 });
              tiles.circle(x * size + size * 0.5, y * size + size * 0.32, size * 0.09).fill({ color: GOLD });
            } else if (id === "fort" || id === "village") {
              tiles.rect(x * size + size * 0.25, y * size + size * 0.3, size * 0.5, size * 0.45).stroke({ width: 1.5, color: INK, alpha: 0.5 });
            } else if (id === "stake-hidden" || id === "stake-revealed") {
              // Cọc: phe ta biết chỗ đóng cọc nên luôn thấy dấu; nước lên thì nét mờ.
              const a = id === "stake-revealed" ? 0.8 : 0.3;
              for (const fx of [0.3, 0.5, 0.7]) {
                const cx = x * size + size * fx;
                tiles.moveTo(cx, y * size + size * 0.75).lineTo(cx, y * size + size * 0.3).stroke({ width: 2, color: INK, alpha: a });
              }
            } else if (id === "mudflat") {
              tiles.circle(x * size + size * 0.35, y * size + size * 0.6, size * 0.05).circle(x * size + size * 0.65, y * size + size * 0.4, size * 0.05).fill({ color: INK, alpha: 0.3 });
            } else if (id === "river" || id === "shallow-water" || id === "swamp") {
              const yy = y * size + size * 0.55;
              tiles.moveTo(x * size + size * 0.2, yy).bezierCurveTo(x * size + size * 0.4, yy - size * 0.12, x * size + size * 0.6, yy + size * 0.12, x * size + size * 0.8, yy).stroke({ width: 1.2, color: INK, alpha: 0.35 });
            }
            if (v.grid.current && (x + y) % 2 === 0 && (id === "river" || id === "shallow-water" || id === "stake-hidden" || id === "stake-revealed")) {
              // Dòng chảy: mũi tên nhỏ chỉ hướng xuôi dòng lúc này.
              const [dx, dy] = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }[v.grid.current] as [number, number];
              const cx = x * size + size / 2;
              const cy = y * size + size * 0.28;
              const a = size * 0.12;
              tiles
                .moveTo(cx - dx * a - dy * a, cy - dy * a - dx * a)
                .lineTo(cx + dx * a, cy + dy * a)
                .lineTo(cx - dx * a + dy * a, cy - dy * a + dx * a)
                .stroke({ width: 1.5, color: 0xffffff, alpha: 0.45 });
            }
          }
        }
        for (let i = 0; i <= v.grid.width; i++) tiles.moveTo(i * size, 0).lineTo(i * size, v.grid.height * size);
        for (let j = 0; j <= v.grid.height; j++) tiles.moveTo(0, j * size).lineTo(v.grid.width * size, j * size);
        tiles.stroke({ width: 1, color: INK, alpha: 0.18 });

        marks.clear();
        const paint = (set: Set<number> | undefined, color: number, alpha: number) => {
          if (!set) return;
          for (const key of set) {
            const x = key % 100_000;
            const y = Math.floor(key / 100_000);
            marks.rect(x * size + 1, y * size + 1, size - 2, size - 2).fill({ color, alpha });
          }
        };
        paint(v.fogTiles, INK, 0.38);
        paint(v.dangerTiles, ENEMY, 0.16);
        paint(v.attackTiles, ENEMY, 0.32);
        paint(v.moveTiles, MOVE, 0.35);
        for (const [ix, iy] of v.items ?? []) {
          // Rương tạm: ô vuông vàng viền mực.
          marks.rect(ix * size + size * 0.3, iy * size + size * 0.35, size * 0.4, size * 0.3).fill(GOLD).stroke({ width: 1.5, color: INK });
        }
        for (const [ix, iy] of v.visited ?? []) {
          marks.rect(ix * size + 1, iy * size + 1, size - 2, size - 2).fill({ color: INK, alpha: 0.12 });
          marks
            .moveTo(ix * size + size * 0.7, iy * size + size * 0.2)
            .lineTo(ix * size + size * 0.78, iy * size + size * 0.28)
            .lineTo(ix * size + size * 0.9, iy * size + size * 0.12)
            .stroke({ width: 2, color: INK, alpha: 0.6 });
        }
        if (v.cursor) marks.rect(v.cursor[0] * size + 2, v.cursor[1] * size + 2, size - 4, size - 4).stroke({ width: 3, color: INK });

        for (const child of units.removeChildren()) child.destroy({ children: true });
        for (const u of v.units) {
          if (u.hp <= 0 || u.gone) continue;
          const pos = u.id === v.selectedId && v.previewPos ? v.previewPos : u.pos;
          const c = new PIXI.Container();
          c.position.set(pos[0] * size + size / 2, pos[1] * size + size / 2);
          const g = new PIXI.Graphics();
          const r = size * 0.38;
          const color = u.faction === "player" ? (u.auto ? ALLY : PLAYER) : u.faction === "wild" ? WILD : ENEMY;
          const alpha = u.acted && !u.passive && (u.faction === v.phase || (u.faction === "wild" && v.phase === "enemy")) ? 0.45 : 1;
          // Công trình vẽ ô vuông, đơn vị vẽ hình tròn.
          if (u.structure) g.rect(-r, -r, r * 2, r * 2).fill({ color, alpha }).stroke({ width: 2, color: INK, alpha: 0.6 });
          else if (u.moveType === "boat-light" || u.moveType === "boat-heavy") {
            // Thuyền: thân nhọn mũi, quay theo hướng vừa đi; lâu thuyền to và có lầu, thuyền vận tải chở hòm, hỏa thuyền có lửa.
            const hull = new PIXI.Graphics();
            const big = u.moveType === "boat-heavy";
            const L = size * (big ? 0.48 : 0.42);
            const W = size * (big ? 0.27 : 0.18);
            hull
              .moveTo(L, 0)
              .lineTo(L * 0.45, -W)
              .lineTo(-L * 0.85, -W)
              .lineTo(-L, -W * 0.5)
              .lineTo(-L, W * 0.5)
              .lineTo(-L * 0.85, W)
              .lineTo(L * 0.45, W)
              .closePath()
              .fill({ color, alpha })
              .stroke({ width: 2, color: INK, alpha: 0.6 });
            const wid = u.weapon.id;
            if (wid.startsWith("lau-thuyen")) hull.rect(-L * 0.55, -W * 0.6, L * 0.6, W * 1.2).stroke({ width: 2, color: GOLD });
            else if (wid === "thuyen-van-tai") hull.rect(-L * 0.6, -W * 0.45, L * 0.3, W * 0.9).rect(-L * 0.2, -W * 0.45, L * 0.3, W * 0.9).stroke({ width: 1.5, color: GOLD });
            else if (wid === "thuyen-hoa-cong") hull.circle(-L * 0.55, 0, W * 0.5).fill({ color: 0xe8862a });
            hull.rotation = { E: 0, S: Math.PI / 2, W: Math.PI, N: -Math.PI / 2 }[u.facing ?? (u.faction === "player" ? "E" : "W")];
            c.addChild(hull);
          } else g.circle(0, 0, r).fill({ color, alpha });
          if (u.isProtected || u.isBoss) g.circle(0, 0, r + 3).stroke({ width: 3, color: GOLD });
          if (u.stuck) g.moveTo(-r, -r).lineTo(r, r).moveTo(r, -r).lineTo(-r, r).stroke({ width: 2, color: INK, alpha: 0.7 });
          if (u.id === v.selectedId) g.circle(0, 0, r + 6).stroke({ width: 2, color: INK });
          if (v.targetIds?.has(u.id)) g.circle(0, 0, r + 6).stroke({ width: 3, color: ENEMY });
          // Thanh máu.
          const w = size * 0.7;
          g.rect(-w / 2, r + 1, w, 4).fill({ color: 0x000000, alpha: 0.2 });
          g.rect(-w / 2, r + 1, (w * u.hp) / u.stats.hp, 4).fill(u.faction === "player" ? 0x4f8a5b : u.faction === "wild" ? 0xb08a2e : 0xc0582b);
          c.addChild(g);
          const label: Text = new PIXI.Text({
            text: u.label ?? shortName(u.name),
            style: { fill: 0xffffff, fontSize: Math.max(9, Math.floor(size * (((u.label ?? "").length > 3) ? 0.24 : 0.3))), fontWeight: "700", fontFamily: "system-ui, sans-serif" },
          });
          label.anchor.set(0.5);
          c.addChild(label);
          units.addChild(c);
        }
      };
      drawRef.current = draw;
      draw();
      ro = new ResizeObserver(() => {
        app.resize();
        draw();
      });
      ro.observe(host);
    })();

    return () => {
      cancelled = true;
      ro?.disconnect();
      drawRef.current = () => {};
      appRef.current?.destroy(true, { children: true });
      appRef.current = null;
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={hostRef} className="h-full w-full overflow-hidden" data-testid="battle-stage" />
    </div>
  );
}
