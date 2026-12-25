"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { playKeyHoverSound, playKeyPressSound } from "./key-sound";
import {
  ContactShadows,
  Environment,
  Lightformer,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import type { Technology } from "./technology-data";

type Props = {
  technologies: Technology[];
  selectedId: string;
  onSelect: (technology: Technology) => void;
  onHover?: (technology: Technology | null) => void;
};

type KeyboardModelProps = Props & {
  isMobile: boolean;
};

const KEY_W = 0.84;
const KEY_D = 0.84;
const GAP_X = 0.065;
const GAP_Z = 0.065;

// Vertical layout (guaranteed zero clipping)
const BASE_H = 0.36;
const RIM_H = 0.11;
const WELL_TOP_Y = BASE_H * 0.5;

// Brushed champagne-gold & hover light-blue palette
const GOLD_PRIMARY = "#000000";
const GOLD_DEEP = "#000000";
const HOVER_BLUE_COLOR = "#dff7ff";
const HOVER_BLUE_EMISSIVE = "#38bdf8";

type BadgeSpec = {
  label: string;
  bg?: string;
  fg: string;
  round?: boolean;
  fontSize?: number;
};

const badgeMap: Record<string, BadgeSpec> = {
  react: { label: "⚛", fg: "#00c8ff", fontSize: 196 },
  nextjs: { label: "N", bg: "#0f172a", fg: "#ffffff", round: true, fontSize: 170 },
  typescript: { label: "TS", bg: "#1d70f5", fg: "#ffffff", fontSize: 144 },
  javascript: { label: "JS", bg: "#facc15", fg: "#0f172a", fontSize: 144 },
  html5: { label: "5", bg: "#f05223", fg: "#ffffff", fontSize: 172 },
  css3: { label: "CSS", bg: "#6c5ce7", fg: "#ffffff", fontSize: 118 },
  tailwind: { label: "TW", bg: "#06b6d4", fg: "#ffffff", fontSize: 136 },
  cssmodules: { label: "CM", bg: "#334155", fg: "#f8fafc", fontSize: 130 },
  vite: { label: "V", bg: "#646cff", fg: "#ffd62e", fontSize: 168 },
  nodejs: { label: "JS", bg: "#16a34a", fg: "#ffffff", fontSize: 142 },
  express: { label: "ex", fg: "#0f172a", fontSize: 174 },
  restapi: { label: "API", bg: "#0ea5e9", fg: "#ffffff", fontSize: 118 },
  mongodb: { label: "M", bg: "#15803d", fg: "#ffffff", fontSize: 164 },
  mongoose: { label: "MG", bg: "#880000", fg: "#ffffff", fontSize: 130 },
  redis: { label: "RD", bg: "#dc2626", fg: "#ffffff", fontSize: 136 },
  mysql: { label: "SQL", bg: "#00758f", fg: "#f29111", fontSize: 118 },
  redux: { label: "RDX", bg: "#764abc", fg: "#ffffff", fontSize: 112 },
  socketio: { label: "IO", bg: "#010101", fg: "#ffffff", round: true, fontSize: 140 },
  reactrouter: { label: "RR", bg: "#ca4245", fg: "#ffffff", fontSize: 136 },
  axios: { label: "AX", bg: "#5a29e4", fg: "#ffffff", fontSize: 136 },
  jwt: { label: "JWT", bg: "#000000", fg: "#d63aff", fontSize: 114 },
  bcrypt: { label: "bc", bg: "#1e293b", fg: "#38bdf8", fontSize: 144 },
  stripe: { label: "S", bg: "#635bff", fg: "#ffffff", fontSize: 172 },
  gemini: { label: "✦", bg: "#1d4ed8", fg: "#f8fafc", round: true, fontSize: 176 },
  nodemailer: { label: "✉", bg: "#0f766e", fg: "#ffffff", fontSize: 156 },
  git: { label: "git", bg: "#ea580c", fg: "#ffffff", fontSize: 126 },
  github: { label: "GH", bg: "#0f172a", fg: "#ffffff", fontSize: 140 },
  postman: { label: "PM", bg: "#ff6c37", fg: "#ffffff", fontSize: 132 },
  npm: { label: "npm", bg: "#cb3837", fg: "#ffffff", fontSize: 112 },
  vscode: { label: "VS", bg: "#007acc", fg: "#ffffff", fontSize: 140 },
};

function useIsMobile(maxWidth = 650) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxWidth}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [maxWidth]);

  return isMobile;
}

/**
 * Picks a compact (cols, rows) grid with minimal or zero empty trailing slots.
 */
function getCompactGrid(count: number): { cols: number; rows: number } {
  if (count <= 0) return { cols: 1, rows: 1 };
  const preferredCols = [7, 6, 5, 8];
  let bestCols = 6;
  let bestWaste = Number.POSITIVE_INFINITY;

  for (const cols of preferredCols) {
    const rows = Math.ceil(count / cols);
    const waste = rows * cols - count;
    if (waste < bestWaste) {
      bestWaste = waste;
      bestCols = cols;
    }
  }
  return { cols: bestCols, rows: Math.ceil(count / bestCols) };
}

function getBadge(tech: Technology): BadgeSpec {
  const norm = [tech.id, tech.name, tech.short]
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const key = Object.keys(badgeMap).find((k) => norm.includes(k));
  return key
    ? badgeMap[key]
    : { label: tech.short.slice(0, 3), bg: "#334155", fg: "#ffffff", fontSize: 124 };
}

function createHaloTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
  grad.addColorStop(0.42, "rgba(255, 255, 255, 0.35)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createKeycapTexture(spec: BadgeSpec): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const dish = ctx.createRadialGradient(
    size * 0.46,
    size * 0.42,
    size * 0.06,
    size * 0.5,
    size * 0.5,
    size * 0.74
  );
  dish.addColorStop(0, "#ffffff");
  dish.addColorStop(0.65, "#f5f7fa");
  dish.addColorStop(1, "#dde4ee");
  ctx.fillStyle = dish;
  ctx.fillRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const box = 315;

  if (spec.bg) {
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.28)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = spec.bg;
    ctx.beginPath();
    if (spec.round) {
      ctx.arc(cx, cy, box * 0.52, 0, Math.PI * 2);
    } else {
      ctx.roundRect(cx - box / 2, cy - box / 2, box, box, 64);
    }
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.34)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (spec.round) {
      ctx.arc(cx, cy, box * 0.495, Math.PI * 1.1, Math.PI * 1.9);
    } else {
      ctx.roundRect(cx - box / 2 + 3, cy - box / 2 + 3, box - 6, box - 6, 61);
    }
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = spec.fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `800 ${spec.fontSize ?? 144}px Inter, system-ui, -apple-system, sans-serif`;
  ctx.fillText(spec.label, cx, cy + 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function roundedRectShape(w: number, d: number, r: number) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

function createSculptedKeyGeometry(
  bottomW = 0.79,
  bottomD = 0.79,
  topW = 0.59,
  topD = 0.59,
  height = 0.34
) {
  const shape = roundedRectShape(bottomW, bottomD, 0.14);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.025,
    bevelSegments: 7,
    curveSegments: 14,
  });

  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const sx = topW / bottomW;
  const sz = topD / bottomD;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = Math.max(0, pos.getY(i));
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp(y / (height + 0.032), 0, 1);
    const ease = t * t * (3 - 2 * t);

    pos.setXYZ(
      i,
      x * THREE.MathUtils.lerp(1, sx, ease),
      y,
      z * THREE.MathUtils.lerp(1, sz, ease)
    );
  }

  geo.computeVertexNormals();
  return geo;
}

function createBezelGeometry(
  outerW: number,
  outerD: number,
  innerW: number,
  innerD: number,
  height: number,
  outerRadius = 0.3,
  innerRadius = 0.16,
  bevelSize = 0.038
) {
  const outer = roundedRectShape(outerW, outerD, outerRadius);
  const hole = new THREE.Path(
    roundedRectShape(innerW, innerD, innerRadius).getPoints(24)
  );
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.044,
    bevelSize,
    bevelSegments: 7,
    curveSegments: 22,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function TechnologyKey({
  technology,
  index,
  cols,
  rows,
  selected,
  onSelect,
  onHoverChange,
  keyGeo,
  haloTexture,
}: {
  technology: Technology;
  index: number;
  cols: number;
  rows: number;
  selected: boolean;
  onSelect: () => void;
  onHoverChange: (hovered: boolean) => void;
  keyGeo: THREE.BufferGeometry;
  haloTexture: THREE.CanvasTexture;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const keyMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const lastHoverSoundRef = useRef(0);
  const keyPitch = useMemo(
    () => 0.94 + ((index % 7) / 6) * 0.14,
    [index]
  );

  const targetColor = useMemo(() => new THREE.Color(), []);
  const targetEmissive = useMemo(() => new THREE.Color(), []);

  const texture = useMemo(
    () => createKeycapTexture(getBadge(technology)),
    [technology]
  );

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  const col = index % cols;
  const row = Math.floor(index / cols);
  const x = (col - (cols - 1) / 2) * (KEY_W + GAP_X);
  const z = (row - (rows - 1) / 2) * (KEY_D + GAP_Z);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;
    const wavePhase = col * 0.55 + row * 0.45;
    const wave = Math.sin(t * 2.1 - wavePhase) * 0.022;

    const targetY =
      WELL_TOP_Y + 0.02 + (selected ? -0.068 : hovered ? 0.078 : wave);

    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      targetY,
      14,
      delta
    );

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      hovered ? -0.04 : 0,
      12,
      delta
    );

    if (keyMatRef.current) {
      if (hovered) {
        targetColor.set(HOVER_BLUE_COLOR);
        targetEmissive.set(HOVER_BLUE_EMISSIVE);
      } else if (selected) {
        targetColor.set("#ffffff");
        targetEmissive.set(GOLD_PRIMARY);
      } else {
        targetColor.set("#f2f5f9");
        targetEmissive.set("#000000");
      }

      const blend = Math.min(1, delta * 14);
      keyMatRef.current.color.lerp(targetColor, blend);
      keyMatRef.current.emissive.lerp(targetEmissive, blend);

      const targetIntensity = hovered ? 0.65 : selected ? 0.22 : 0;
      keyMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        keyMatRef.current.emissiveIntensity,
        targetIntensity,
        14,
        delta
      );
    }

    if (haloRef.current) {
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      const targetOpacity = hovered ? 0.55 : selected ? 0.24 : 0;
      mat.color.set(hovered ? HOVER_BLUE_EMISSIVE : GOLD_PRIMARY);
      mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 12, delta);

      const targetScale = hovered ? 1.48 : selected ? 1.22 : 1;
      const nextScale = THREE.MathUtils.damp(
        haloRef.current.scale.x,
        targetScale,
        12,
        delta
      );
      haloRef.current.scale.set(nextScale, nextScale, 1);
    }
  });

  return (
    <group
      ref={groupRef}
      position={[x, WELL_TOP_Y + 0.02, z]}
      onPointerEnter={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHoverChange(true);
        document.body.style.cursor = "pointer";

        const now = performance.now();
        if (now - lastHoverSoundRef.current > 65) {
          lastHoverSoundRef.current = now;
          playKeyHoverSound(keyPitch, 0.08);
        }
      }}
      onPointerLeave={(e) => {
        e.stopPropagation();
        setHovered(false);
        onHoverChange(false);
        document.body.style.cursor = "pointer";
      }}
      onClick={(e) => {
        e.stopPropagation();
        playKeyPressSound(keyPitch * 0.95, 0.22);
        onSelect();
      }}
    >
      <mesh
        ref={haloRef}
        position={[0, 0.015, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={1}
      >
        <planeGeometry args={[1.15, 1.15]} />
        <meshBasicMaterial
          map={haloTexture}
          color={HOVER_BLUE_EMISSIVE}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh geometry={keyGeo} position={[0, 0.04, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          ref={keyMatRef}
          color="#f2f5f9"
          emissive="#000000"
          emissiveIntensity={0}
          roughness={0.18}
          metalness={0.04}
          clearcoat={0.65}
          clearcoatRoughness={0.14}
          envMapIntensity={1.35}
          toneMapped={false}
        />
      </mesh>

      <mesh
        position={[0, 0.428, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={2}
      >
        <planeGeometry args={[0.56, 0.56]} />
        <meshBasicMaterial
          map={texture}
          transparent
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-2}
          polygonOffsetUnits={-2}
        />
      </mesh>
    </group>
  );
}

function KeyboardModel(props: KeyboardModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const spinAngleRef = useRef(-0.78);
  const [hoveredCount, setHoveredCount] = useState(0);

  const techs = props.technologies;
  const { cols, rows } = useMemo(
    () => getCompactGrid(techs.length),
    [techs.length]
  );

  const width = cols * KEY_W + (cols - 1) * GAP_X;
  const depth = rows * KEY_D + (rows - 1) * GAP_Z;

  const frameW = width + 0.58;
  const frameD = depth + 0.58;
  const innerW = width + 0.12;
  const innerD = depth + 0.12;

  const keyGeo = useMemo(() => createSculptedKeyGeometry(), []);
  const haloTexture = useMemo(() => createHaloTexture(), []);
  const bezelGeo = useMemo(
    () => createBezelGeometry(frameW, frameD, innerW, innerD, RIM_H + 0.14),
    [frameW, frameD, innerW, innerD]
  );
  const goldTrimGeo = useMemo(
    () =>
      createBezelGeometry(
        innerW + 0.09,
        innerD + 0.09,
        innerW + 0.015,
        innerD + 0.015,
        0.036,
        0.19,
        0.16,
        0.01
      ),
    [innerW, innerD]
  );
  const outerGlowGeo = useMemo(
    () =>
      createBezelGeometry(
        frameW + 0.14,
        frameD + 0.14,
        frameW - 0.02,
        frameD - 0.02,
        0.02,
        0.34,
        0.28,
        0.015
      ),
    [frameW, frameD]
  );

  const screwOffsetX = frameW / 2 - 0.15;
  const screwOffsetZ = frameD / 2 - 0.15;
  const cornerScrews: [number, number][] = [
    [-screwOffsetX, -screwOffsetZ],
    [screwOffsetX, -screwOffsetZ],
    [-screwOffsetX, screwOffsetZ],
    [screwOffsetX, screwOffsetZ],
  ];

  useEffect(() => {
    return () => {
      keyGeo.dispose();
      haloTexture.dispose();
      bezelGeo.dispose();
      goldTrimGeo.dispose();
      outerGlowGeo.dispose();
    };
  }, [keyGeo, haloTexture, bezelGeo, goldTrimGeo, outerGlowGeo]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;

    const spinSpeed = hoveredCount > 0 ? 0.05 : 0.28;
    spinAngleRef.current += delta * spinSpeed;

    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      spinAngleRef.current + state.pointer.x * 0.18,
      4,
      delta
    );

    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      0.38 + state.pointer.y * 0.08 + Math.sin(t * 0.6) * 0.03,
      3.5,
      delta
    );

    rootRef.current.rotation.z = THREE.MathUtils.damp(
      rootRef.current.rotation.z,
      Math.cos(t * 0.5) * 0.03,
      3,
      delta
    );

    rootRef.current.position.y = Math.sin(t * 1.1) * 0.05;
  });

  return (
    <group ref={rootRef} scale={props.isMobile ? 1.86 : 1.5}>
      <RoundedBox
        args={[frameW - 0.04, 0.18, frameD - 0.04]}
        radius={0.14}
        smoothness={8}
        position={[0, -BASE_H / 2 - 0.02, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#7f8ea3"
          metalness={0.94}
          roughness={0.22}
          clearcoat={0.5}
        />
      </RoundedBox>

      <RoundedBox
        args={[frameW + 0.02, 0.036, frameD + 0.02]}
        radius={0.16}
        smoothness={8}
        position={[0, -0.095, 0]}
      >
        <meshPhysicalMaterial
          color={GOLD_PRIMARY}
          metalness={0.97}
          roughness={0.16}
          clearcoat={0.75}
          clearcoatRoughness={0.1}
          envMapIntensity={2.0}
        />
      </RoundedBox>

      <mesh geometry={goldTrimGeo} position={[0, RIM_H + 0.102, 0]} castShadow>
        <meshPhysicalMaterial
          color={GOLD_PRIMARY}
          metalness={0.97}
          roughness={0.14}
          clearcoat={0.75}
          clearcoatRoughness={0.08}
          envMapIntensity={2.1}
        />
      </mesh>

      <mesh geometry={bezelGeo} position={[0, -0.06, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#c5ceda"
          metalness={0.95}
          roughness={0.16}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
          envMapIntensity={1.8}
        />
      </mesh>

      {cornerScrews.map(([sx, sz], i) => (
        <mesh key={i} position={[sx, RIM_H + 0.135, sz]}>
          <cylinderGeometry args={[0.038, 0.038, 0.02, 6]} />
          <meshPhysicalMaterial
            color={GOLD_DEEP}
            metalness={0.98}
            roughness={0.18}
            clearcoat={0.7}
          />
        </mesh>
      ))}

      <RoundedBox
        args={[0.32, 0.026, 0.06]}
        radius={0.012}
        smoothness={4}
        position={[frameW / 2 - 0.56, RIM_H + 0.132, frameD / 2 - 0.12]}
      >
        <meshPhysicalMaterial
          color={GOLD_PRIMARY}
          metalness={0.97}
          roughness={0.16}
          clearcoat={0.7}
        />
      </RoundedBox>

      <mesh position={[0, WELL_TOP_Y - 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[innerW + 0.04, innerD + 0.04]} />
        <meshStandardMaterial color="#0b111a" roughness={0.85} metalness={0.15} />
      </mesh>

      <mesh position={[0, -0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[frameW * 1.45, frameD * 1.45]} />
        <meshBasicMaterial
          map={haloTexture}
          color={hoveredCount > 0 ? HOVER_BLUE_EMISSIVE : GOLD_PRIMARY}
          transparent
          opacity={hoveredCount > 0 ? 0.38 : 0.26}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh geometry={outerGlowGeo} position={[0, -0.11, 0]}>
        <meshBasicMaterial
          color={hoveredCount > 0 ? HOVER_BLUE_EMISSIVE : GOLD_PRIMARY}
          transparent
          opacity={hoveredCount > 0 ? 0.85 : 0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {techs.map((technology, index) => (
        <TechnologyKey
          key={technology.id}
          technology={technology}
          index={index}
          cols={cols}
          rows={rows}
          selected={props.selectedId === technology.id}
          onSelect={() => props.onSelect(technology)}
          onHoverChange={(isHovered) => {
            setHoveredCount((c) => Math.max(0, c + (isHovered ? 1 : -1)));
            props.onHover?.(isHovered ? technology : null);
          }}
          keyGeo={keyGeo}
          haloTexture={haloTexture}
        />
      ))}
    </group>
  );
}

export default function TechnologyKeyboard(props: Props) {
  const isMobile = useIsMobile(650);

  return (
    <div
      className="technology-canvas"
      style={{
        width: "100%",
        height: isMobile ? "300px" : "520px",
        background: "transparent",
        overflow: "visible",
      }}
    >
      <Canvas
        shadows
        camera={{
          position: isMobile ? [0, 10.6, 13.2] : [0, 9.8, 11.4],
          fov: isMobile ? 35 : 32,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.42} color="#f8fafc" />

        <directionalLight
          position={[5, 11, 6]}
          intensity={2.2}
          color="#fffaf0"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
        />

        <directionalLight position={[-7, 4, -5]} intensity={1.6} color="#cbd5e1" />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={3.2}
            position={[0, 8, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[14, 4, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            position={[-8, 3, -2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[10, 3, 1]}
            color="#e2e8f0"
          />
          <Lightformer
            form="rect"
            intensity={2.5}
            position={[8, 4, 4]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[10, 2.5, 1]}
            color="#f5deb3"
          />
          <Lightformer
            form="ring"
            intensity={1.3}
            position={[0, 5, -7]}
            scale={8}
            color="#d4af6a"
          />
        </Environment>

        <KeyboardModel {...props} isMobile={isMobile} />

        <ContactShadows
          position={[0, -0.78, 0]}
          opacity={0.45}
          scale={13}
          blur={2.5}
          far={4}
          color="#020617"
        />
      </Canvas>
    </div>
  );
}