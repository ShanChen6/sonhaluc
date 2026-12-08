"use client";

// Bản thử sa bàn 3D (Shan 08/12/2026, hướng Fire Emblem 3DS): bản đồ ô vuông dựng thành sa bàn nghiêng có độ cao,
// mặt nước lên xuống theo thủy triều, cọc nhô khi triều rút; chọn quân để xem vùng đi, bấm địch kề bên để vào cảnh
// giao chiến 3D. Chỉ là bản thử cảm giác và tốc độ: không dùng luật trận thật, số liệu giao chiến là số mẫu, hình người
// và thuyền là khối tạm (không phải asset).

import { type ReactNode, useEffect, useRef, useState } from "react";
import type * as THREE from "three";

export interface ProtoUnit {
  id: string;
  name: string;
  side: "ta" | "dich";
  x: number;
  y: number;
  amphibious?: boolean;
  lord?: boolean;
  boat?: boolean;
  /** Kiểu di chuyển trong content/terrain (foot, cavalry, boat-light…). */
  moveType: string;
  mov: number;
}

/** Một loại địa hình lấy từ content/terrain/terrain.json (luật thật của game). */
export interface TerrainInfo {
  name: string;
  moveCost: Record<string, number | null>;
  avoid: number;
  defBonus: number;
}

interface Props {
  title: string;
  rows: string[];
  legend: Record<string, string>;
  units: ProtoUnit[];
  stakeAreas: [number, number, number, number][];
  terrain: Record<string, TerrainInfo>;
  navLinks?: ReactNode;
}

interface MenuItem {
  label: string;
  run: () => void;
  /** Quân bị nhắm khi chọn mục này (hiện dấu mục tiêu). */
  target?: string;
}

interface TileInfo {
  name: string;
  cost: number | null;
  moveType: string;
  avoid: number;
  defBonus: number;
}

const MOVE_TYPE: Record<string, string> = {
  foot: "bộ binh",
  cavalry: "kỵ binh",
  heavy: "giáp nặng",
  "boat-light": "thuyền nhẹ",
  "boat-heavy": "thuyền lớn",
  amphibious: "lội nước",
};

interface Duel {
  attacker: ProtoUnit;
  defender: ProtoUnit;
  hpA: number;
  hpD: number;
  maxA: number;
  maxD: number;
  log: string;
}

const HIGH_TIDE = 0.02;
const LOW_TIDE = -0.3;

/** Độ cao mặt ô theo địa hình. */
const HEIGHT: Record<string, number> = {
  plain: 0.12,
  village: 0.14,
  smithy: 0.14,
  forest: 0.14,
  hill: 0.55,
  reeds: 0.06,
  mudflat: -0.06,
  river: -0.45,
  bridge: -0.45,
  road: 0.1,
  mountain: 1.3,
  "shallow-water": -0.2,
  swamp: 0.04,
  fort: 0.4,
  "citadel-wall": 0.85,
  "gate-closed": 0.7,
  "cave-sealed": 0.9,
  cave: 0.6,
  cliff: 1.0,
  palace: 0.3,
};

/** Ô không đi bộ qua được (sông chỉ cho quân lội nước hoặc thuyền). */
const BLOCKED = new Set(["mountain", "cliff", "citadel-wall", "gate-closed", "cave-sealed"]);

const COLOR: Record<string, string> = {
  plain: "#a3a76a",
  village: "#a99067",
  smithy: "#8d6b4d",
  forest: "#62803f",
  hill: "#8f7b51",
  reeds: "#929a5c",
  mudflat: "#7a6548",
  river: "#3d5552",
  bridge: "#3d5552",
  road: "#bba27a",
  mountain: "#7a7466",
  "shallow-water": "#4f6f68",
  swamp: "#6d7347",
  fort: "#8a7357",
  "citadel-wall": "#8c8378",
  "gate-closed": "#6b4a2e",
  "cave-sealed": "#5e584e",
  cave: "#6e6658",
  cliff: "#857c6c",
  palace: "#a8463a",
};

/** Băm cố định (không dùng ngẫu nhiên) để mỗi lần tải sa bàn giống nhau. */
const hash = (x: number, y: number, k = 0) => {
  let h = (x * 374761393 + y * 668265263 + k * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

export default function SaBan3D({ title, rows, legend, units, stakeAreas, terrain, navLinks }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [fps, setFps] = useState(0);
  const [lowTide, setLowTide] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [duel, setDuel] = useState<Duel | null>(null);
  const [menu, setMenu] = useState<MenuItem[] | null>(null);
  const [tile, setTile] = useState<TileInfo | null>(null);
  const [hint, setHint] = useState("Chọn một quân ta (xanh) để xem vùng đi. Bàn phím: mũi tên di ô, Enter chọn, Esc hủy, E kết thúc lượt.");
  const api = useRef<{ setTide: (low: boolean) => void; endTurn: () => void; key: (e: KeyboardEvent) => void; mark: (id: string | null) => void } | null>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    void (async () => {
      const T = await import("three");
      const { MapControls } = await import("three/addons/controls/MapControls.js");
      if (disposed || !host.current) return;
      cleanup = buildScene(T, MapControls, host.current, {
        rows,
        legend,
        units,
        stakeAreas,
        terrain,
        onFps: setFps,
        onTile: setTile,
        onSelect: setSelected,
        onHint: setHint,
        onDuel: setDuel,
        onMenu: setMenu,
        api,
      });
    })();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [rows, legend, units, stakeAreas, terrain]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("[role=menu]")) return;
      if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)
        if (e.key === "Enter" || e.key === " ") return;
      api.current?.key(e);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="scene-go flex min-h-dvh flex-col">
      <header className="flex flex-wrap items-center gap-3 border-b border-vang-khung/40 bg-go-lo/95 px-4 py-2">
        <h1 className="chu-thep-vang text-lg font-bold">{title}</h1>
        <span className="rounded border border-vang-khung/50 px-2 py-0.5 text-xs text-tren-go-nhat">Bản thử 3D</span>
        <span className="ml-auto text-sm text-tren-go-nhat tabular-nums" aria-live="off">
          {fps} khung/giây
        </span>
        {navLinks}
        <button
          type="button"
          className="min-h-11 rounded border border-vang-khung bg-go-lo px-3 text-sm text-vang-nhat hover:bg-white/10"
          onClick={() => api.current?.endTurn()}
          aria-keyshortcuts="E"
        >
          Kết thúc lượt (E)
        </button>
        {stakeAreas.length > 0 && (
        <button
          type="button"
          className="min-h-11 rounded border border-vien-dong bg-go-lo px-3 text-sm text-tren-go hover:border-vang-khung"
          onClick={() => {
            const next = !lowTide;
            setLowTide(next);
            api.current?.setTide(next);
          }}
        >
          {lowTide ? "Cho triều lên" : "Cho triều rút"}
        </button>
        )}
      </header>
      <div className="relative flex-1">
        <div ref={host} className="absolute inset-0" />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit max-w-[92%] rounded bg-go-lo/85 px-3 py-1.5 text-center text-sm text-tren-go">
          {selected ? `${units.find((u) => u.id === selected)?.name}: ` : ""}
          {hint}
        </p>
        {tile && !duel && (
          <div className="khung-go pointer-events-none absolute top-3 left-3 px-3 py-2 text-sm text-tren-go" aria-live="off">
            <p className="font-bold text-vang-nhat">{tile.name}</p>
            <p className="tabular-nums text-tren-go-nhat">
              {tile.cost === null ? `Không đi được (${MOVE_TYPE[tile.moveType] ?? tile.moveType})` : `Tốn ${tile.cost} bước (${MOVE_TYPE[tile.moveType] ?? tile.moveType})`}
            </p>
            <p className="tabular-nums text-tren-go-nhat">
              Né +{tile.avoid} · Thủ +{tile.defBonus}
            </p>
          </div>
        )}
        {menu && !duel && (
          <div
            role="menu"
            aria-label="Hành động"
            className="khung-go absolute top-3 right-3 flex min-w-44 flex-col gap-1 p-2"
            onKeyDown={(e) => {
              const items = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=menuitem]")];
              const i = items.indexOf(document.activeElement as HTMLButtonElement);
              if (e.key === "ArrowDown" || e.key === "s") items[(i + 1) % items.length]?.focus();
              else if (e.key === "ArrowUp" || e.key === "w") items[(i - 1 + items.length) % items.length]?.focus();
              else if (e.key === "Escape" || e.key === "Backspace") items.at(-1)?.click();
              else return;
              e.preventDefault();
            }}
          >
            {menu.map((m, i) => (
              <button
                key={m.label}
                type="button"
                role="menuitem"
                autoFocus={i === 0}
                onClick={() => {
                  api.current?.mark(null);
                  m.run();
                }}
                onFocus={() => api.current?.mark(m.target ?? null)}
                onMouseEnter={() => api.current?.mark(m.target ?? null)}
                className="min-h-11 rounded px-3 text-left text-tren-go hover:bg-white/10 focus-visible:bg-white/10"
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
        {duel && <DuelPanel duel={duel} />}
      </div>
    </div>
  );
}

function DuelPanel({ duel }: { duel: Duel }) {
  const bar = (hp: number, max: number, side: "ta" | "dich") => (
    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-black/50">
      <div
        className={`h-full transition-[width] duration-300 ${side === "ta" ? "bg-[#4f86c6]" : "bg-[#c8493c]"}`}
        style={{ width: `${(hp / max) * 100}%` }}
      />
    </div>
  );
  const card = (u: ProtoUnit, hp: number, max: number, hit: number, dmg: number, crit: number) => (
    <div className="khung-go flex-1 px-4 py-3">
      <p className="font-bold text-vang-nhat">{u.name}</p>
      <p className="text-sm text-tren-go-nhat tabular-nums">
        Máu {hp}/{max}
      </p>
      {bar(hp, max, u.side)}
      <p className="mt-2 grid grid-cols-3 gap-2 text-center text-xs text-tren-go-nhat tabular-nums">
        <span>
          Sát thương <b className="block text-base text-tren-go">{dmg}</b>
        </span>
        <span>
          Trúng <b className="block text-base text-tren-go">{hit}%</b>
        </span>
        <span>
          Chí mạng <b className="block text-base text-tren-go">{crit}%</b>
        </span>
      </p>
    </div>
  );
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3">
      <p className="mx-auto rounded bg-go-lo/90 px-3 py-1 text-center text-tren-go" aria-live="polite">
        {duel.log}
      </p>
      <div className="flex gap-3">
        {card(duel.attacker, duel.hpA, duel.maxA, 86, 9, 6)}
        {card(duel.defender, duel.hpD, duel.maxD, 54, 6, 0)}
      </div>
    </div>
  );
}

interface BuildOpts {
  rows: string[];
  legend: Record<string, string>;
  units: ProtoUnit[];
  stakeAreas: [number, number, number, number][];
  onFps: (n: number) => void;
  onSelect: (id: string | null) => void;
  onHint: (s: string) => void;
  onDuel: (d: Duel | null) => void;
  onMenu: (m: MenuItem[] | null) => void;
  onTile: (t: TileInfo | null) => void;
  terrain: Record<string, TerrainInfo>;
  api: { current: { setTide: (low: boolean) => void; endTurn: () => void; key: (e: KeyboardEvent) => void; mark: (id: string | null) => void } | null };
}

type Three = typeof THREE;

function buildScene(
  T: Three,
  MapControlsCtor: typeof import("three/addons/controls/MapControls.js").MapControls,
  host: HTMLDivElement,
  o: BuildOpts,
): () => void {
  const H = o.rows.length;
  const W = o.rows[0]?.length ?? 0;
  const terrainAt = (x: number, y: number) => o.legend[o.rows[y]?.[x] ?? "."] ?? "plain";
  const wx = (x: number) => x - W / 2 + 0.5;
  const wz = (y: number) => y - H / 2 + 0.5;
  const topOf = (x: number, y: number) => {
    const t = terrainAt(x, y);
    const base = HEIGHT[t] ?? 0.12;
    if (t === "hill") return base + hash(x, y) * 0.25;
    if (t === "mountain" || t === "cliff") return base + hash(x, y) * 0.5;
    return base + (hash(x, y) - 0.5) * 0.03;
  };

  // ---------- Renderer, camera ----------
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);

  const sky = new T.Color("#e9cf9c");
  const scene = new T.Scene();
  scene.background = sky;
  scene.fog = new T.Fog(sky, 30, 60);

  const camera = new T.PerspectiveCamera(36, 1, 0.1, 200);
  // Mở cảnh nhìn vào quân chủ tướng; màn dọc (điện thoại) lùi xa hơn để thấy đủ đội hình.
  const lord = o.units.find((u) => u.lord) ?? o.units.find((u) => u.side === "ta");
  const focus = new T.Vector3(lord ? wx(lord.x) + 3 : 0, 0, lord ? wz(lord.y) - 3 : 0);
  const far = host.clientWidth < host.clientHeight ? 1.25 : 1;
  camera.position.set(focus.x - 2 * far, 17 * far, focus.z + 16 * far);
  const controls = new MapControlsCtor(camera, renderer.domElement);
  controls.target.copy(focus);
  controls.enableDamping = true;
  controls.maxPolarAngle = 1.15;
  controls.minPolarAngle = 0.45;
  controls.minDistance = 8;
  controls.maxDistance = 26;

  scene.add(new T.HemisphereLight("#fff1d6", "#4a3a26", 1.1));
  const sun = new T.DirectionalLight("#ffd79a", 2.2);
  sun.position.set(-14, 22, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -20;
  sc.right = 20;
  sc.top = 16;
  sc.bottom = -16;
  scene.add(sun);

  // ---------- Ô địa hình (một InstancedMesh) ----------
  const tileGeo = new T.BoxGeometry(1, 1, 1);
  const tileMat = new T.MeshStandardMaterial({ roughness: 0.95 });
  const tiles = new T.InstancedMesh(tileGeo, tileMat, W * H);
  tiles.receiveShadow = true;
  const m4 = new T.Matrix4();
  const col = new T.Color();
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const top = topOf(x, y);
      const h = top + 1.2;
      m4.makeScale(0.985, h, 0.985).setPosition(wx(x), top - h / 2, wz(y));
      const i = y * W + x;
      tiles.setMatrixAt(i, m4);
      col.set(COLOR[terrainAt(x, y)] ?? "#a3a76a").offsetHSL(0, 0, (hash(x, y, 3) - 0.5) * 0.05);
      tiles.setColorAt(i, col);
    }
  scene.add(tiles);

  // ---------- Viền cảnh ngoài bản đồ (không đi vào được) ----------
  // Kéo dài địa hình mép ra RIM ô: sông/bãi bùn chảy tiếp, đất liền chuyển dần thành rừng, đồi rồi núi.
  const RIM = 14;
  const WATERY = new Set(["river", "bridge", "mudflat", "shallow-water"]);
  const rimCells: { x: number; y: number; t: string; top: number }[] = [];
  for (let y = -RIM; y < H + RIM; y++)
    for (let x = -RIM; x < W + RIM; x++) {
      if (x >= 0 && y >= 0 && x < W && y < H) continue;
      const cx = Math.min(W - 1, Math.max(0, x));
      const cy = Math.min(H - 1, Math.max(0, y));
      const d = Math.max(cx - x, x - cx, cy - y, y - cy);
      const edge = terrainAt(cx, cy);
      const r = hash(x, y, 7);
      let t: string;
      let top: number;
      if (WATERY.has(edge)) {
        t = "river";
        top = HEIGHT.river!;
      } else if (d >= 5 + Math.floor(r * 3)) {
        t = "mountain";
        top = 0.5 + (d - 4) * 0.35 + r * 0.6;
      } else if (d >= 3 || edge === "forest" || r > 0.7) {
        t = r > 0.35 ? "forest" : "hill";
        top = t === "hill" ? 0.4 + r * 0.4 : 0.14;
      } else {
        t = edge === "mountain" || edge === "cliff" || edge === "citadel-wall" ? "mountain" : "plain";
        top = t === "mountain" ? 1 + r : 0.12;
      }
      rimCells.push({ x, y, t, top });
    }
  const rim = new T.InstancedMesh(tileGeo, new T.MeshStandardMaterial({ roughness: 1 }), rimCells.length);
  rim.receiveShadow = true;
  rimCells.forEach((c, i) => {
    const h = c.top + 1.2;
    rim.setMatrixAt(i, m4.makeScale(1, h, 1).setPosition(wx(c.x), c.top - h / 2, wz(c.y)));
    col.set(COLOR[c.t] ?? "#a3a76a").offsetHSL(0, -0.06, -0.07 + (hash(c.x, c.y, 3) - 0.5) * 0.05);
    rim.setColorAt(i, col);
  });
  scene.add(rim);
  // Khung gỗ mảnh đánh dấu mép vùng chơi.
  const frameMat = new T.MeshStandardMaterial({ color: "#6b4a22", roughness: 0.8 });
  for (const [sx, sz, px, pz] of [
    [W + 0.3, 0.12, 0, -H / 2 - 0.06],
    [W + 0.3, 0.12, 0, H / 2 + 0.06],
    [0.12, H + 0.3, -W / 2 - 0.06, 0],
    [0.12, H + 0.3, W / 2 + 0.06, 0],
  ] as const) {
    const bar = new T.Mesh(new T.BoxGeometry(sx, 0.08, sz), frameMat);
    bar.position.set(px, 0.2, pz);
    scene.add(bar);
  }

  // ---------- Trang trí: cây, nhà, lau, cầu ----------
  const deco: { geo: THREE.BufferGeometry; color: string; mats: THREE.Matrix4[] }[] = [];
  const add = (geo: THREE.BufferGeometry, color: string) => {
    const d = { geo, color, mats: [] as THREE.Matrix4[] };
    deco.push(d);
    return d.mats;
  };
  const crown = add(new T.ConeGeometry(0.26, 0.7, 7), "#3f6b34");
  const trunk = add(new T.CylinderGeometry(0.05, 0.06, 0.25, 5), "#5a3d22");
  const hut = add(new T.BoxGeometry(0.42, 0.26, 0.34), "#b08f62");
  const roof = add(new T.ConeGeometry(0.36, 0.3, 4), "#6f5a35");
  const reed = add(new T.CylinderGeometry(0.012, 0.015, 0.45, 4), "#e2d6ab");
  const plank = add(new T.BoxGeometry(1, 0.08, 0.9), "#7a5533");
  const stake = add(new T.ConeGeometry(0.05, 0.55, 5), "#4a3220");
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const t = terrainAt(x, y);
      const top = topOf(x, y);
      if (t === "forest")
        for (let k = 0; k < 3; k++) {
          const px = wx(x) + (hash(x, y, k) - 0.5) * 0.6;
          const pz = wz(y) + (hash(x, y, k + 9) - 0.5) * 0.6;
          const s = 0.75 + hash(x, y, k + 4) * 0.5;
          trunk.push(new T.Matrix4().makeScale(s, s, s).setPosition(px, top + 0.12 * s, pz));
          crown.push(new T.Matrix4().makeScale(s, s, s).setPosition(px, top + 0.55 * s, pz));
        }
      if (t === "village" || t === "smithy") {
        hut.push(new T.Matrix4().setPosition(wx(x), top + 0.13, wz(y)));
        roof.push(new T.Matrix4().makeRotationY(Math.PI / 4).setPosition(wx(x), top + 0.41, wz(y)));
      }
      if (t === "reeds")
        for (let k = 0; k < 7; k++)
          reed.push(
            new T.Matrix4().setPosition(
              wx(x) + (hash(x, y, k) - 0.5) * 0.8,
              top + 0.2,
              wz(y) + (hash(x, y, k + 20) - 0.5) * 0.8,
            ),
          );
      if (t === "bridge") plank.push(new T.Matrix4().setPosition(wx(x), 0.1, wz(y)));
    }
  for (const c of rimCells)
    if (c.t === "forest")
      for (let k = 0; k < 3; k++) {
        const px = wx(c.x) + (hash(c.x, c.y, k) - 0.5) * 0.6;
        const pz = wz(c.y) + (hash(c.x, c.y, k + 9) - 0.5) * 0.6;
        const sz = 0.9 + hash(c.x, c.y, k + 4) * 0.6;
        trunk.push(new T.Matrix4().makeScale(sz, sz, sz).setPosition(px, c.top + 0.12 * sz, pz));
        crown.push(new T.Matrix4().makeScale(sz, sz, sz).setPosition(px, c.top + 0.55 * sz, pz));
      }
  // Cọc: ở các bãi cắm cọc, trên ô sông và bãi bùn, đỉnh cọc thấp hơn mặt nước lúc triều lên.
  for (const [x0, y0, x1, y1] of o.stakeAreas)
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const t = terrainAt(x, y);
        if (t !== "river" && t !== "mudflat") continue;
        for (let k = 0; k < 3; k++)
          stake.push(
            new T.Matrix4()
              .makeRotationZ((hash(x, y, k + 30) - 0.5) * 0.25)
              .setPosition(wx(x) + (k - 1) * 0.28, topOf(x, y) + 0.2, wz(y) + (hash(x, y, k) - 0.5) * 0.4),
          );
      }
  for (const d of deco) {
    if (!d.mats.length) continue;
    const mesh = new T.InstancedMesh(d.geo, new T.MeshStandardMaterial({ color: d.color, roughness: 0.9 }), d.mats.length);
    d.mats.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // ---------- Mặt nước ----------
  const water = new T.Mesh(
    new T.PlaneGeometry(W + RIM * 2, H + RIM * 2, 64, 48),
    new T.MeshStandardMaterial({ color: "#3a7f86", transparent: true, opacity: 0.78, roughness: 0.15, metalness: 0.1 }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = HIGH_TIDE;
  scene.add(water);
  let tideTarget = HIGH_TIDE;

  // ---------- Quân ----------
  const units = o.units.map((u) => ({ ...u, boat: u.boat || u.moveType.startsWith("boat") }));
  const figures = new Map<string, THREE.Group>();
  for (const u of units) {
    const g = u.boat ? makeBoat(T, u.side) : makeFigure(T, u.side, u.lord ?? false, 1.5, u.moveType === "cavalry");
    g.position.set(wx(u.x), u.boat ? 0.02 : topOf(u.x, u.y), wz(u.y));
    g.rotation.y = u.side === "ta" ? 0 : Math.PI;
    g.userData.id = u.id;
    scene.add(g);
    figures.set(u.id, g);
  }

  // ---------- Vùng đi / vùng đánh ----------
  const overlayGeo = new T.PlaneGeometry(0.92, 0.92);
  overlayGeo.rotateX(-Math.PI / 2);
  const moveMesh = new T.InstancedMesh(
    overlayGeo,
    new T.MeshBasicMaterial({ color: "#3d7be0", transparent: true, opacity: 0.45, depthWrite: false }),
    W * H,
  );
  const atkMesh = new T.InstancedMesh(
    overlayGeo,
    new T.MeshBasicMaterial({ color: "#e0453d", transparent: true, opacity: 0.45, depthWrite: false }),
    W * H,
  );
  moveMesh.count = 0;
  atkMesh.count = 0;
  scene.add(moveMesh, atkMesh);
  let moveSet = new Set<number>();
  let atkSet = new Set<number>();
  let selected: (typeof units)[number] | null = null;
  let prev = new Map<number, number>();
  const pathTo = (k: number) => {
    const path: number[] = [];
    for (let c: number | undefined = k; c !== undefined && prev.has(c); c = prev.get(c)) path.unshift(c);
    return path;
  };

  const occupied = (x: number, y: number) => units.find((u) => u.x === x && u.y === y);
  /** Chi phí đi vào ô theo bảng địa hình thật; null = không đi được. */
  const costOf = (u: ProtoUnit, x: number, y: number): number | null => {
    const info = o.terrain[terrainAt(x, y)];
    if (!info) return BLOCKED.has(terrainAt(x, y)) ? null : 1;
    return info.moveCost[u.moveType] ?? null;
  };
  const overlayY = (x: number, y: number) => Math.max(topOf(x, y), water.position.y) + 0.02;

  const showRange = (u: (typeof units)[number]) => {
    // Dijkstra: mỗi ô tốn số bước theo địa hình và kiểu di chuyển (rừng 2, đầm lầy với kỵ binh 4…).
    // Không đi xuyên qua bất kỳ quân nào, kể cả đồng đội.
    const dist = new Map<number, number>([[u.y * W + u.x, 0]]);
    prev = new Map();
    const q: [number, number][] = [[u.x, u.y]];
    while (q.length) {
      q.sort((a, b) => dist.get(a[1] * W + a[0])! - dist.get(b[1] * W + b[0])!);
      const [x, y] = q.shift()!;
      const d = dist.get(y * W + x)!;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const c = costOf(u, nx, ny);
        if (c === null || d + c > u.mov) continue;
        if ((dist.get(ny * W + nx) ?? Infinity) <= d + c) continue;
        if (occupied(nx, ny)) continue;
        dist.set(ny * W + nx, d + c);
        prev.set(ny * W + nx, y * W + x);
        q.push([nx, ny]);
      }
    }
    moveSet = new Set(dist.keys());
    atkSet = new Set();
    for (const k of moveSet)
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nx = (k % W) + dx;
        const ny = Math.floor(k / W) + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        if (!moveSet.has(ny * W + nx)) atkSet.add(ny * W + nx);
      }
    paint();
  };
  const paint = () => {
    let i = 0;
    for (const k of moveSet) moveMesh.setMatrixAt(i++, m4.makeTranslation(wx(k % W), overlayY(k % W, Math.floor(k / W)), wz(Math.floor(k / W))));
    moveMesh.count = i;
    moveMesh.instanceMatrix.needsUpdate = true;
    i = 0;
    for (const k of atkSet) atkMesh.setMatrixAt(i++, m4.makeTranslation(wx(k % W), overlayY(k % W, Math.floor(k / W)), wz(Math.floor(k / W))));
    atkMesh.count = i;
    atkMesh.instanceMatrix.needsUpdate = true;
  };
  const clearRange = () => {
    moveSet = new Set();
    atkSet = new Set();
    paint();
  };

  // ---------- Đi bộ có tween ----------
  // Đi theo đường BFS, từng ô một, quay mặt theo hướng mỗi bước (không đi xuyên địa hình).
  const tweens: { obj: THREE.Object3D; pts: THREE.Vector3[]; t: number; done?: () => void }[] = [];
  const STEP = 0.16;
  const moveTo = (u: (typeof units)[number], x: number, y: number, done?: () => void) => {
    const g = figures.get(u.id)!;
    const path = pathTo(y * W + x);
    const pts = [g.position.clone(), ...path.map((k) => new T.Vector3(wx(k % W), u.boat ? 0.02 : topOf(k % W, Math.floor(k / W)), wz(Math.floor(k / W))))];
    tweens.push({ obj: g, pts, t: 0, done });
    u.x = x;
    u.y = y;
  };

  // ---------- Cảnh giao chiến (scene riêng, cùng renderer) ----------
  let duelScene: THREE.Scene | null = null;
  let duelCam: THREE.PerspectiveCamera | null = null;
  let duelT = 0;
  let duelData: { a: THREE.Group; d: THREE.Group; att: (typeof units)[number]; def: (typeof units)[number]; hpD: number; hpA: number; flags: Set<string> } | null = null;
  const startDuel = (att: (typeof units)[number], def: (typeof units)[number]) => {
    const s = new T.Scene();
    s.background = new T.Color("#e7c993");
    s.fog = new T.Fog("#e7c993", 8, 26);
    s.add(new T.HemisphereLight("#fff1d6", "#4a3a26", 1.2));
    const l = new T.DirectionalLight("#ffd79a", 2.4);
    l.position.set(-4, 8, 6);
    l.castShadow = true;
    s.add(l);
    const ground = new T.Mesh(
      new T.CircleGeometry(14, 40),
      new T.MeshStandardMaterial({ color: COLOR[terrainAt(def.x, def.y)] ?? "#a3a76a", roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    s.add(ground);
    // Vài cây và đồi làm nền.
    for (let k = 0; k < 14; k++) {
      const tr = new T.Mesh(new T.ConeGeometry(0.6, 1.8, 7), new T.MeshStandardMaterial({ color: "#3f6b34" }));
      const ang = (k / 14) * Math.PI - Math.PI * 0.05;
      tr.position.set(Math.cos(ang) * (8 + hash(k, 1) * 3), 0.9, -Math.sin(ang) * (6 + hash(k, 2) * 3) - 2);
      tr.castShadow = true;
      s.add(tr);
    }
    const a = att.boat ? makeBoat(T, att.side) : makeFigure(T, att.side, att.lord ?? false, 2.2, att.moveType === "cavalry");
    if (att.boat) a.scale.setScalar(2.4);
    const d = def.boat ? makeBoat(T, def.side) : makeFigure(T, def.side, false, 2.2, def.moveType === "cavalry");
    if (def.boat) d.scale.setScalar(2.4);
    a.position.set(-2.6, 0, 0);
    d.position.set(2.6, 0, 0);
    a.rotation.y = 0;
    d.rotation.y = Math.PI;
    s.add(a, d);
    const cam = new T.PerspectiveCamera(40, 1, 0.1, 100);
    duelScene = s;
    duelCam = cam;
    duelT = 0;
    duelData = { a, d, att, def, hpA: 26, hpD: 20, flags: new Set() };
    o.onDuel({ attacker: att, defender: def, hpA: 26, hpD: 20, maxA: 26, maxD: 20, log: "Giao chiến!" });
  };
  const endDuel = () => {
    if (duelData && duelData.hpD <= 0) {
      const g = figures.get(duelData.def.id);
      if (g) scene.remove(g);
      units.splice(units.indexOf(duelData.def), 1);
    }
    const att = duelData?.att;
    duelScene = null;
    duelCam = null;
    duelData = null;
    o.onDuel(null);
    if (att) finish(att);
  };
  const stepDuel = (dt: number) => {
    if (!duelData || !duelCam) return;
    duelT += dt;
    const { a, d, att, def, flags } = duelData;
    const t = duelT;
    // Camera trượt vào rồi lia nhẹ.
    duelCam.position.set(-1.5 + Math.min(t, 1) * 1.5, 2.6, 9 - Math.min(t, 1) * 1.6);
    duelCam.lookAt(0, 1.3, 0);
    const phase = (from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));
    // Người đánh lao tới, chém, lui về.
    const run = phase(0.6, 1.0);
    const back = phase(1.6, 2.0);
    a.position.x = -2.6 + 3.6 * run - 3.6 * back;
    swing(a, phase(1.0, 1.25));
    animateLegs(a, run > 0 && run < 1 ? t : back > 0 && back < 1 ? t : 0);
    if (t > 1.2 && !flags.has("hit")) {
      flags.add("hit");
      duelData.hpD = Math.max(0, duelData.hpD - 9);
      flash(d);
      o.onDuel({ attacker: att, defender: def, hpA: duelData.hpA, hpD: duelData.hpD, maxA: 26, maxD: 20, log: `${att.name} đánh trúng: 9 sát thương.` });
    }
    d.position.x = 2.6 + Math.sin(phase(1.2, 1.5) * Math.PI) * 0.6;
    // Phản đòn: địch lao tới, ta né.
    const run2 = phase(2.3, 2.7);
    const back2 = phase(3.2, 3.6);
    if (!def.boat) {
      d.position.x -= 3.6 * run2 - 3.6 * back2;
      swing(d, phase(2.7, 2.95));
      animateLegs(d, run2 > 0 && run2 < 1 ? t : back2 > 0 && back2 < 1 ? t : 0);
    }
    a.position.z = -Math.sin(phase(2.75, 3.1) * Math.PI) * 0.9;
    if (t > 2.85 && !flags.has("miss")) {
      flags.add("miss");
      o.onDuel({ attacker: att, defender: def, hpA: duelData.hpA, hpD: duelData.hpD, maxA: 26, maxD: 20, log: `${def.name} phản đòn: trượt!` });
    }
    if (t > 4.2) endDuel();
  };

  // ---------- Menu hành động sau khi đi (kiểu SRPG): Đánh / Chờ / Quay lại ----------
  const acted = new Set<string>();
  let menuOpen = false;
  const dim = (u: ProtoUnit, on: boolean) =>
    figures.get(u.id)?.traverse((ob) => {
      const m = (ob as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (m && "color" in m) {
        if (on) {
          m.userData.base ??= m.color.getHex();
          m.color.multiplyScalar(0.45);
        } else if (m.userData.base !== undefined) m.color.setHex(m.userData.base as number);
      }
    });
  const finish = (u: ProtoUnit) => {
    acted.add(u.id);
    dim(u, true);
    menuOpen = false;
    o.onMenu(null);
    o.onSelect(null);
    if (units.filter((v) => v.side === "ta").every((v) => acted.has(v.id))) newTurn();
    else o.onHint("Chọn một quân ta (xanh) để xem vùng đi.");
  };
  // Lượt mới (bản thử chưa có lượt địch): quân ta sáng lại, camera và con trỏ về chủ tướng.
  let turn = 1;
  const newTurn = () => {
    for (const v of units) if (acted.has(v.id)) dim(v, false);
    acted.clear();
    selected = null;
    clearRange();
    o.onSelect(null);
    turn++;
    const lord = units.find((v) => v.lord) ?? units.find((v) => v.side === "ta");
    if (lord) {
      setCursor(lord.x, lord.y);
      panTo(lord.x, lord.y);
    }
    o.onHint(`Lượt ${turn}: mọi quân ta đã sẵn sàng.`);
  };
  const openMenu = (u: (typeof units)[number], from: [number, number], fromRot: number) => {
    menuOpen = true;
    o.onSelect(u.id);
    const foes = units.filter((v) => v.side !== u.side && Math.abs(v.x - u.x) + Math.abs(v.y - u.y) === 1);
    o.onHint(foes.length ? "Chọn hành động: đánh quân địch kề bên, hoặc chờ." : "Chọn hành động.");
    o.onMenu([
      ...foes.map((f) => ({
        label: `Đánh ${f.name}`,
        target: f.id,
        run: () => {
          const g = figures.get(u.id)!;
          g.rotation.y = Math.atan2(-(f.y - u.y), f.x - u.x);
          menuOpen = false;
          o.onMenu(null);
          startDuel(u, f);
        },
      })),
      { label: "Chờ", run: () => finish(u) },
      {
        label: "Quay lại",
        run: () => {
          const g = figures.get(u.id)!;
          u.x = from[0];
          u.y = from[1];
          g.position.set(wx(u.x), u.boat ? 0.02 : topOf(u.x, u.y), wz(u.y));
          g.rotation.y = fromRot;
          menuOpen = false;
          o.onMenu(null);
          selected = u;
          o.onHint("Ô xanh là vùng đi; bấm quân địch trên ô đỏ để giao chiến.");
          showRange(u);
        },
      },
    ]);
  };

  // ---------- Con trỏ ô (bàn phím) và lia camera ----------
  const cursor = new T.Mesh(
    new T.RingGeometry(0.4, 0.5, 4, 1, Math.PI / 4),
    new T.MeshBasicMaterial({ color: "#f3d48a", transparent: true, opacity: 0.95, depthWrite: false, side: T.DoubleSide }),
  );
  cursor.rotation.x = -Math.PI / 2;
  cursor.scale.setScalar(Math.SQRT2);
  scene.add(cursor);
  const cur = { x: 0, y: 0 };
  const setCursor = (x: number, y: number) => {
    cur.x = Math.min(W - 1, Math.max(0, x));
    cur.y = Math.min(H - 1, Math.max(0, y));
  };
  let pan: THREE.Vector3 | null = null;
  const panTo = (x: number, y: number) => (pan = new T.Vector3(wx(x), 0, wz(y)));
  const onKey = (e: KeyboardEvent) => {
    if (duelScene || menuOpen || tweens.length) return;
    const k = e.key;
    const d: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      w: [0, -1],
      s: [0, 1],
      a: [-1, 0],
      d: [1, 0],
    };
    const step = d[k];
    if (step) {
      setCursor(cur.x + step[0], cur.y + step[1]);
      // Con trỏ ra gần mép màn hình thì camera đi theo.
      const v = new T.Vector3(wx(cur.x), 0, wz(cur.y)).project(camera);
      if (Math.abs(v.x) > 0.7 || Math.abs(v.y) > 0.6) panTo(cur.x, cur.y);
    } else if (k === "Enter" || k === " ") act(cur.x, cur.y);
    else if (k === "Escape" || k === "Backspace") {
      if (selected) {
        setCursor(selected.x, selected.y);
        selected = null;
        clearRange();
        o.onSelect(null);
        o.onHint("Chọn một quân ta (xanh) để xem vùng đi.");
      }
    } else if (k === "e" || k === "E") newTurn();
    else if (k === "Tab") {
      // Tab: nhảy tới quân ta kế tiếp chưa hành động.
      const ready = units.filter((v) => v.side === "ta" && !acted.has(v.id));
      if (!ready.length) return;
      const i = ready.findIndex((v) => v.x === cur.x && v.y === cur.y);
      const n = ready[(i + (e.shiftKey ? ready.length - 1 : 1)) % ready.length]!;
      setCursor(n.x, n.y);
      panTo(n.x, n.y);
    } else return;
    e.preventDefault();
  };
  // Dấu mục tiêu: mũi tên đỏ lơ lửng + vòng đỏ dưới chân quân đang bị nhắm.
  const marker = new T.Group();
  const arrow = new T.Mesh(new T.ConeGeometry(0.24, 0.48, 4), new T.MeshBasicMaterial({ color: "#ff3b2b", depthTest: false, fog: false, toneMapped: false }));
  arrow.rotation.x = Math.PI;
  const ring = new T.Mesh(
    new T.RingGeometry(0.5, 0.62, 32),
    new T.MeshBasicMaterial({ color: "#ff4a3a", transparent: true, opacity: 0.9, side: T.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  marker.add(arrow, ring);
  marker.visible = false;
  arrow.renderOrder = 10;
  scene.add(marker);
  let markedId: string | null = null;
  const mark = (id: string | null) => (markedId = id);
  // Khung thông tin ô dưới con trỏ.
  let lastTile = -1;
  const showTile = () => {
    const k = cur.y * W + cur.x;
    const who = selected ?? occupied(cur.x, cur.y);
    const mt = who?.moveType ?? "foot";
    const key = k * 31 + mt.length;
    if (key === lastTile) return;
    lastTile = key;
    const info = o.terrain[terrainAt(cur.x, cur.y)];
    o.onTile({
      name: info?.name ?? terrainAt(cur.x, cur.y),
      cost: who ? costOf(who, cur.x, cur.y) : (info?.moveCost.foot ?? null),
      moveType: mt,
      avoid: info?.avoid ?? 0,
      defBonus: info?.defBonus ?? 0,
    });
  };
  o.api.current = { setTide: (low) => (tideTarget = low ? LOW_TIDE : HIGH_TIDE), endTurn: () => newTurn(), key: onKey, mark };
  {
    const lord = o.units.find((v) => v.lord) ?? o.units.find((v) => v.side === "ta");
    if (lord) setCursor(lord.x, lord.y);
  }

  // ---------- Chọn bằng chuột / chạm ----------
  const ray = new T.Raycaster();
  const ndc = new T.Vector2();
  let downAt: [number, number] | null = null;
  const onDown = (e: PointerEvent) => {
    downAt = [e.clientX, e.clientY];
    pan = null;
  };
  const onUp = (e: PointerEvent) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6 || duelScene || menuOpen || tweens.length) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // Bấm trúng hình quân thì lấy ô của quân đó (trước đây tia đi xuyên qua người, trúng ô phía sau).
    const figHit = ray.intersectObjects([...figures.values()], true)[0];
    let x: number;
    let y: number;
    if (figHit) {
      let obj: THREE.Object3D | null = figHit.object;
      while (obj && obj.userData.id === undefined) obj = obj.parent;
      const u = units.find((v) => v.id === obj?.userData.id);
      if (!u) return;
      x = u.x;
      y = u.y;
    } else {
      const hit = ray.intersectObject(tiles)[0];
      if (hit?.instanceId === undefined) return;
      x = hit.instanceId % W;
      y = Math.floor(hit.instanceId / W);
    }
    setCursor(x, y);
    act(x, y);
  };
  const act = (x: number, y: number) => {
    const there = occupied(x, y);
    if (selected && there && there.side !== selected.side && atkSet.has(y * W + x)) {
      // Đi tới ô kề địch gần nhất trong vùng đi rồi đánh.
      const att = selected;
      const adj = [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ].filter(([ax, ay]) => moveSet.has(ay! * W + ax!));
      adj.sort((p, q) => Math.abs(p[0]! - att.x) + Math.abs(p[1]! - att.y) - (Math.abs(q[0]! - att.x) + Math.abs(q[1]! - att.y)));
      const [ax, ay] = adj[0] ?? [att.x, att.y];
      clearRange();
      selected = null;
      o.onSelect(null);
      moveTo(att, ax!, ay!, () => {
        figures.get(att.id)!.rotation.y = Math.atan2(-(there.y - att.y), there.x - att.x);
        startDuel(att, there);
      });
      return;
    }
    if (selected && moveSet.has(y * W + x) && (!there || there === selected)) {
      const u = selected;
      const from: [number, number] = [u.x, u.y];
      const fromRot = figures.get(u.id)!.rotation.y;
      clearRange();
      selected = null;
      moveTo(u, x, y, () => openMenu(u, from, fromRot));
      return;
    }
    if (there && there.side === "ta" && !acted.has(there.id)) {
      selected = there;
      o.onSelect(there.id);
      o.onHint("Ô xanh là vùng đi; bấm quân địch trên ô đỏ để giao chiến.");
      showRange(there);
      return;
    }
    selected = null;
    o.onSelect(null);
    clearRange();
    o.onHint(there ? `${there.name} (quân địch).` : "Chọn một quân ta (xanh) để xem vùng đi.");
  };
  const onMove = (e: PointerEvent) => {
    if (duelScene || e.buttons) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(tiles)[0];
    if (hit?.instanceId !== undefined) setCursor(hit.instanceId % W, Math.floor(hit.instanceId / W));
  };
  renderer.domElement.addEventListener("pointermove", onMove);
  renderer.domElement.addEventListener("pointerdown", onDown);
  // Móc cho kiểm thử: đổi tọa độ ô sang tọa độ màn hình.
  (window as unknown as { __thu3d?: unknown }).__thu3d = {
    newTurn: () => {
      for (const v of units) if (acted.has(v.id)) dim(v, false);
      acted.clear();
    },
    focus: (x: number, y: number) => {
      const d = camera.position.clone().sub(controls.target);
      controls.target.set(wx(x), 0, wz(y));
      camera.position.copy(controls.target).add(d);
    },
    screen: (x: number, y: number) => {
      const v = new T.Vector3(wx(x), topOf(x, y), wz(y)).project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height];
    },
  };
  renderer.domElement.addEventListener("pointerup", onUp);

  // ---------- Kích thước, vòng lặp ----------
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (duelCam) {
      duelCam.aspect = w / h;
      duelCam.updateProjectionMatrix();
    }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const clock = new T.Clock();
  let frames = 0;
  let acc = 0;
  let elapsed = 0;
  const pos = water.geometry.attributes.position!;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    frames++;
    acc += dt;
    if (acc >= 1) {
      o.onFps(Math.round(frames / acc));
      frames = 0;
      acc = 0;
    }
    // Thủy triều và sóng nhẹ.
    water.position.y += (tideTarget - water.position.y) * Math.min(1, dt * 1.6);
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(elapsed * 1.3 + pos.getX(i) * 0.7 + pos.getY(i) * 0.4) * 0.025);
    pos.needsUpdate = true;
    for (const u of units) if (u.boat) figures.get(u.id)!.position.y = water.position.y + Math.sin(elapsed * 2 + u.x) * 0.03;
    if (moveSet.size) paint();
    // Tween đi bộ.
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i]!;
      tw.t += dt;
      const segs = tw.pts.length - 1;
      const f = Math.min(segs, tw.t / STEP);
      const seg = Math.min(segs - 1, Math.floor(f));
      if (segs > 0) {
        const a = tw.pts[seg]!;
        const b = tw.pts[seg + 1]!;
        const k = f - seg;
        tw.obj.position.lerpVectors(a, b, k);
        // Nhảy nhẹ khi lên xuống bậc địa hình.
        tw.obj.position.y += Math.sin(k * Math.PI) * (Math.abs(b.y - a.y) > 0.05 ? 0.15 : 0.03);
        tw.obj.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x);
      }
      const doneMove = f >= segs;
      animateLegs(tw.obj as THREE.Group, doneMove ? 0 : elapsed);
      if (doneMove) {
        tweens.splice(i, 1);
        tw.done?.();
      }
    }
    if (duelScene && duelCam) {
      duelCam.aspect = host.clientWidth / Math.max(1, host.clientHeight);
      duelCam.updateProjectionMatrix();
      stepDuel(dt);
      if (duelScene && duelCam) renderer.render(duelScene, duelCam);
      return;
    }
    cursor.position.set(wx(cur.x), overlayY(cur.x, cur.y) + 0.01, wz(cur.y));
    showTile();
    const hoverFoe = selected && !menuOpen ? occupied(cur.x, cur.y) : undefined;
    const tgt = units.find((v) => v.id === markedId) ?? (hoverFoe && hoverFoe.side !== selected?.side && atkSet.has(cur.y * W + cur.x) ? hoverFoe : undefined);
    marker.visible = !!tgt;
    if (tgt) {
      const g = figures.get(tgt.id)!;
      marker.position.set(g.position.x, g.position.y, g.position.z);
      arrow.position.y = 1.85 + Math.sin(elapsed * 4) * 0.1;
      arrow.rotation.y = elapsed * 2;
      ring.position.y = 0.1;
      ring.scale.setScalar(1 + Math.sin(elapsed * 6) * 0.08);
    }
    (cursor.material as THREE.MeshBasicMaterial).opacity = 0.65 + Math.sin(elapsed * 5) * 0.3;
    if (pan) {
      const k = Math.min(1, dt * 5);
      const dx = (pan.x - controls.target.x) * k;
      const dz = (pan.z - controls.target.z) * k;
      controls.target.x += dx;
      controls.target.z += dz;
      camera.position.x += dx;
      camera.position.z += dz;
      if (Math.hypot(pan.x - controls.target.x, pan.z - controls.target.z) < 0.02) pan = null;
    }
    controls.update();
    // Giữ tâm nhìn trong bản đồ: kéo không ra được vùng trống.
    const cx = Math.min(W / 2 - 2, Math.max(-W / 2 + 2, controls.target.x));
    const cz = Math.min(H / 2 - 1, Math.max(-H / 2 + 1, controls.target.z));
    if (cx !== controls.target.x || cz !== controls.target.z) {
      camera.position.x += cx - controls.target.x;
      camera.position.z += cz - controls.target.z;
      controls.target.x = cx;
      controls.target.z = cz;
    }
    renderer.render(scene, camera);
  });

  return () => {
    renderer.setAnimationLoop(null);
    ro.disconnect();
    renderer.domElement.removeEventListener("pointerdown", onDown);
    renderer.domElement.removeEventListener("pointermove", onMove);
    renderer.domElement.removeEventListener("pointerup", onUp);
    controls.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    o.api.current = null;
  };
}

// ---------- Hình người, thuyền tạm (khối đơn giản) ----------

function makeFigure(T: Three, side: "ta" | "dich", lord: boolean, scale: number, horse = false): THREE.Group {
  const cloth = side === "ta" ? (lord ? "#24406b" : "#2f5a8a") : lord ? "#6e1a10" : "#8f2a1c";
  const g = new T.Group();
  const mat = (c: string) => new T.MeshStandardMaterial({ color: c, roughness: 0.8 });
  const base = new T.Mesh(new T.CylinderGeometry(0.3, 0.32, 0.05, 20), mat(side === "ta" ? "#4f86c6" : "#c8493c"));
  base.position.y = 0.025;
  g.add(base);
  const legL = new T.Mesh(new T.BoxGeometry(0.08, 0.26, 0.09), mat("#3b2a1a"));
  const legR = legL.clone();
  legL.position.set(0, 0.18, -0.06);
  legR.position.set(0, 0.18, 0.06);
  legL.name = "legL";
  legR.name = "legR";
  const body = new T.Mesh(new T.CylinderGeometry(0.11, 0.15, 0.34, 8), mat(cloth));
  body.position.y = 0.46;
  const armor = new T.Mesh(new T.CylinderGeometry(0.125, 0.14, 0.2, 8), mat(side === "ta" ? "#5d5a52" : "#6b5d4b"));
  armor.position.y = 0.5;
  const head = new T.Mesh(new T.SphereGeometry(0.09, 12, 10), mat("#c99a6e"));
  head.position.y = 0.72;
  // Ta: khăn búi tóc; địch: mũ trụ tròn có vành gáy.
  const hat =
    side === "ta"
      ? new T.Mesh(new T.SphereGeometry(0.06, 8, 6), mat("#1f1a14"))
      : new T.Mesh(new T.SphereGeometry(0.1, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat("#4a4038"));
  hat.position.y = side === "ta" ? 0.8 : 0.74;
  const arm = new T.Group();
  arm.name = "arm";
  arm.position.set(0, 0.6, 0.15);
  const upper = new T.Mesh(new T.BoxGeometry(0.07, 0.24, 0.07), mat(cloth));
  upper.position.y = -0.1;
  const weapon = new T.Mesh(new T.BoxGeometry(0.03, lord ? 0.55 : 0.75, 0.03), mat("#b8b2a2"));
  weapon.position.set(0.12, -0.2, 0);
  weapon.rotation.z = -1.2;
  arm.add(upper, weapon);
  for (const m of [legL, legR, body, armor, head, hat, upper, weapon]) m.castShadow = true;
  g.add(legL, legR, body, armor, head, hat, arm);
  if (lord) {
    const flag = new T.Mesh(new T.PlaneGeometry(0.22, 0.16), new T.MeshStandardMaterial({ color: "#d4a24c", side: T.DoubleSide }));
    flag.position.set(-0.12, 1.0, -0.1);
    const pole = new T.Mesh(new T.CylinderGeometry(0.01, 0.01, 0.6), mat("#5a3d22"));
    pole.position.set(-0.12, 0.8, -0.2);
    flag.position.z = -0.2;
    flag.position.x = -0.01;
    g.add(pole, flag);
  }
  if (horse) {
    // Kỵ binh: thân ngựa khối tạm, người ngồi cao hơn.
    const hm = mat("#6b4a2e");
    const hb = new T.Mesh(new T.BoxGeometry(0.5, 0.2, 0.2), hm);
    hb.position.y = 0.34;
    const hn = new T.Mesh(new T.BoxGeometry(0.12, 0.26, 0.12), hm);
    hn.position.set(0.26, 0.5, 0);
    hn.rotation.z = -0.4;
    const hh = new T.Mesh(new T.BoxGeometry(0.2, 0.1, 0.1), hm);
    hh.position.set(0.36, 0.62, 0);
    for (const [lx, lz] of [
      [0.18, 0.07],
      [0.18, -0.07],
      [-0.18, 0.07],
      [-0.18, -0.07],
    ] as const) {
      const leg = new T.Mesh(new T.BoxGeometry(0.06, 0.26, 0.06), hm);
      leg.position.set(lx, 0.15, lz);
      leg.castShadow = true;
      g.add(leg);
    }
    for (const m of [hb, hn, hh]) m.castShadow = true;
    g.add(hb, hn, hh);
    for (const c of g.children) if (c !== base && !c.name.startsWith("leg") && !([hb, hn, hh] as THREE.Object3D[]).includes(c) && c.position.y > 0.3) c.position.y += 0.22;
    g.getObjectByName("legL")!.visible = false;
    g.getObjectByName("legR")!.visible = false;
  }
  g.scale.setScalar(scale);
  return g;
}

function makeBoat(T: Three, side: "ta" | "dich" = "dich"): THREE.Group {
  const g = new T.Group();
  const hull = new T.Mesh(new T.BoxGeometry(0.9, 0.16, 0.36), new T.MeshStandardMaterial({ color: "#5a3d22", roughness: 0.8 }));
  hull.position.y = 0.06;
  const sail = new T.Mesh(
    new T.PlaneGeometry(0.42, 0.5),
    new T.MeshStandardMaterial({ color: "#b8a27a", side: T.DoubleSide, roughness: 0.9 }),
  );
  sail.position.set(0, 0.45, 0);
  sail.rotation.y = Math.PI / 2;
  const mast = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, 0.7), new T.MeshStandardMaterial({ color: "#3b2a1a" }));
  mast.position.y = 0.4;
  const ring = new T.Mesh(new T.TorusGeometry(0.42, 0.025, 6, 24), new T.MeshBasicMaterial({ color: side === "ta" ? "#4f86c6" : "#c8493c" }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.02;
  for (const m of [hull, sail, mast]) m.castShadow = true;
  g.add(hull, sail, mast, ring);
  return g;
}

function swing(g: THREE.Group, k: number) {
  const arm = g.getObjectByName("arm");
  if (arm) arm.rotation.z = k > 0 && k < 1 ? -Math.sin(k * Math.PI) * 2.2 : 0;
}

function animateLegs(g: THREE.Group, t: number) {
  const l = g.getObjectByName("legL");
  const r = g.getObjectByName("legR");
  if (!l || !r) return;
  const a = t ? Math.sin(t * 16) * 0.6 : 0;
  l.rotation.z = a;
  r.rotation.z = -a;
}

function flash(g: THREE.Group) {
  g.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
    if (m && "emissive" in m) {
      m.emissive.set("#ffffff");
      setTimeout(() => m.emissive.set("#000000"), 140);
    }
  });
}
