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
  /** Trận đêm: ô nằm ngoài tầm nhìn của quân ta (vẽ tối). Đơn vị địch ở đó đã bị lọc khỏi `units`. */
  fogTiles?: Set<number>;
}

interface Props {
  view: StageView;
  onTile: (x: number, y: number) => void;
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

const MAX_ZOOM = 3;
/** Ngưỡng (px) phân biệt chạm với kéo. */
const DRAG_SLOP = 8;

export default function BattleStage({ view, onTile }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  // Camera: zoom ≥ 1 nhân với cỡ ô vừa khung; pan là độ lệch (px) của bàn cờ so với vị trí căn giữa.
  const camRef = useRef({ zoom: 1, panX: 0, panY: 0 });
  const zoomByRef = useRef<(factor: number, cx?: number, cy?: number) => void>(() => {});
  const appRef = useRef<Application | null>(null);
  const viewRef = useRef(view);
  const onTileRef = useRef(onTile);
  const drawRef = useRef<() => void>(() => {});

  useEffect(() => {
    viewRef.current = view;
    onTileRef.current = onTile;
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
        const v = viewRef.current;
        return Math.max(8, Math.floor(Math.min(app.screen.width / v.grid.width, app.screen.height / v.grid.height)));
      };
      /** Giữ bàn cờ không trôi khỏi khung: khi to hơn khung thì mép bàn không lọt vào trong. */
      const clampPan = () => {
        const v = viewRef.current;
        const cam = camRef.current;
        const size = Math.floor(fit() * cam.zoom);
        const limX = Math.max(0, (size * v.grid.width - app.screen.width) / 2);
        const limY = Math.max(0, (size * v.grid.height - app.screen.height) / 2);
        cam.panX = Math.max(-limX, Math.min(limX, cam.panX));
        cam.panY = Math.max(-limY, Math.min(limY, cam.panY));
      };
      const layout = () => {
        const v = viewRef.current;
        clampPan();
        const cam = camRef.current;
        const size = Math.floor(fit() * cam.zoom);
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
      /** Phóng to/thu nhỏ quanh điểm (cx, cy) trên canvas, mặc định là tâm khung. */
      const zoomBy = (factor: number, cx = app.screen.width / 2, cy = app.screen.height / 2) => {
        const cam = camRef.current;
        const next = Math.max(1, Math.min(MAX_ZOOM, cam.zoom * factor));
        const k = next / cam.zoom;
        // Điểm dưới con trỏ đứng yên: tâm khung + pan dịch theo tỉ lệ.
        const mx = cx - app.screen.width / 2;
        const my = cy - app.screen.height / 2;
        cam.panX = mx - (mx - cam.panX) * k;
        cam.panY = my - (my - cam.panY) * k;
        cam.zoom = next;
        draw();
      };
      zoomByRef.current = zoomBy;

      // Chạm, kéo, chụm hai ngón bằng Pointer Events trên canvas (một bộ cho chuột, bút, cảm ứng).
      const canvas = app.canvas;
      canvas.style.touchAction = "none";
      const pts = new Map<number, { x: number; y: number }>();
      let gesture: { startX: number; startY: number; panX: number; panY: number; moved: boolean; pinch?: { dist: number; zoom: number } } | null = null;
      const local = (e: MouseEvent) => {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const dist = () => {
        const [a, b] = [...pts.values()];
        return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
      };
      canvas.addEventListener("pointerdown", (e) => {
        canvas.setPointerCapture(e.pointerId);
        pts.set(e.pointerId, local(e));
        const p = local(e);
        const cam = camRef.current;
        if (pts.size === 1) gesture = { startX: p.x, startY: p.y, panX: cam.panX, panY: cam.panY, moved: false };
        else if (pts.size === 2 && gesture) gesture = { ...gesture, moved: true, pinch: { dist: dist(), zoom: cam.zoom } };
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!pts.has(e.pointerId) || !gesture) return;
        pts.set(e.pointerId, local(e));
        const cam = camRef.current;
        if (gesture.pinch && pts.size >= 2) {
          const [a, b] = [...pts.values()];
          const d = dist();
          if (d > 0 && gesture.pinch.dist > 0) zoomBy((gesture.pinch.zoom * d) / gesture.pinch.dist / cam.zoom, (a!.x + b!.x) / 2, (a!.y + b!.y) / 2);
          return;
        }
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
          // Nhấc một ngón khi đang chụm: ngón còn lại tiếp tục kéo từ vị trí hiện tại.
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
          e.preventDefault();
          const p = local(e);
          zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15, p.x, p.y);
        },
        { passive: false },
      );

      const draw = () => {
        const v = viewRef.current;
        const { size, ox, oy } = layout();
        board.position.set(ox, oy);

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
        if (v.cursor) marks.rect(v.cursor[0] * size + 2, v.cursor[1] * size + 2, size - 4, size - 4).stroke({ width: 3, color: INK });

        for (const child of units.removeChildren()) child.destroy({ children: true });
        for (const u of v.units) {
          if (u.hp <= 0 || u.gone) continue;
          const pos = u.id === v.selectedId && v.previewPos ? v.previewPos : u.pos;
          const c = new PIXI.Container();
          c.position.set(pos[0] * size + size / 2, pos[1] * size + size / 2);
          const g = new PIXI.Graphics();
          const r = size * 0.38;
          const color = u.faction === "player" ? (u.auto ? ALLY : PLAYER) : ENEMY;
          const alpha = u.acted && !u.passive && u.faction === v.phase ? 0.45 : 1;
          // Công trình vẽ ô vuông, đơn vị vẽ hình tròn.
          if (u.structure) g.rect(-r, -r, r * 2, r * 2).fill({ color, alpha }).stroke({ width: 2, color: INK, alpha: 0.6 });
          else g.circle(0, 0, r).fill({ color, alpha });
          if (u.isProtected || u.isBoss) g.circle(0, 0, r + 3).stroke({ width: 3, color: GOLD });
          if (u.stuck) g.moveTo(-r, -r).lineTo(r, r).moveTo(r, -r).lineTo(-r, r).stroke({ width: 2, color: INK, alpha: 0.7 });
          if (u.id === v.selectedId) g.circle(0, 0, r + 6).stroke({ width: 2, color: INK });
          if (v.targetIds?.has(u.id)) g.circle(0, 0, r + 6).stroke({ width: 3, color: ENEMY });
          // Thanh máu.
          const w = size * 0.7;
          g.rect(-w / 2, r + 1, w, 4).fill({ color: 0x000000, alpha: 0.2 });
          g.rect(-w / 2, r + 1, (w * u.hp) / u.stats.hp, 4).fill(u.faction === "player" ? 0x4f8a5b : 0xc0582b);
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
      zoomByRef.current = () => {};
      appRef.current?.destroy(true, { children: true });
      appRef.current = null;
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={hostRef} className="h-full w-full overflow-hidden" data-testid="battle-stage" />
      <div className="absolute right-2 bottom-2 flex flex-col gap-1" role="group" aria-label="Thu phóng bàn cờ">
        <button type="button" className="zoom-btn" aria-label="Phóng to" onClick={() => zoomByRef.current(1.4)}>
          +
        </button>
        <button type="button" className="zoom-btn" aria-label="Thu nhỏ" onClick={() => zoomByRef.current(1 / 1.4)}>
          −
        </button>
        <button
          type="button"
          className="zoom-btn text-xs"
          aria-label="Vừa khung"
          onClick={() => {
            camRef.current = { zoom: 1, panX: 0, panY: 0 };
            drawRef.current();
          }}
        >
          ⤢
        </button>
      </div>
    </div>
  );
}
