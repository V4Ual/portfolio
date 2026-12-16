"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";

interface SkillsCloud3DProps {
  skills: string[];
  onSelectSkill?: (skill: string) => void;
  activeSkill?: string;
}

interface CloudPoint {
  label: string;
  position: THREE.Vector3;
}

function fibonacciSpherePositions(count: number, radius: number): THREE.Vector3[] {
  const positions: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    positions.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }

  return positions;
}

function CloudScene({
  points,
  isDark,
  isPausedRef,
  pillRefs,
}: {
  points: CloudPoint[];
  isDark: boolean;
  isPausedRef: React.RefObject<boolean>;
  pillRefs: React.RefObject<Array<HTMLButtonElement | null>>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const scratchWorld = useMemo(() => new THREE.Vector3(), []);
  const scratchNdc = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, size }, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (!isPausedRef.current) {
      group.rotation.y += delta * 0.14;
    }

    group.updateMatrixWorld();

    const pills = pillRefs.current;
    for (let i = 0; i < points.length; i++) {
      const el = pills[i];
      if (!el) continue;

      scratchWorld.copy(points[i].position).applyMatrix4(group.matrixWorld);
      const dist = camera.position.distanceTo(scratchWorld);
      scratchNdc.copy(scratchWorld).project(camera);

      const x = (scratchNdc.x * 0.5 + 0.5) * size.width;
      const y = (-scratchNdc.y * 0.5 + 0.5) * size.height;
      const scale = Math.min(1.18, Math.max(0.65, 5.2 / Math.max(dist, 0.5)));
      const opacity = Math.min(1, Math.max(0.35, 1.35 - (dist - 3.5) / 5.5));
      const zIndex = Math.round((1 - scratchNdc.z) * 1000);

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(2);
      el.style.zIndex = String(zIndex);
    }
  });

  const wireColor = isDark ? "#22d3ee" : "#0284c7";

  return (
    <>
      <ambientLight intensity={0.8} />
      <group ref={groupRef}>
        {/* Subtle wireframe core */}
        <mesh>
          <icosahedronGeometry args={[1.45, 2]} />
          <meshBasicMaterial
            color={wireColor}
            wireframe
            transparent
            opacity={isDark ? 0.14 : 0.18}
          />
        </mesh>

        {points.map(({ label, position }) => (
          <group key={label} position={position}>
            <mesh>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color={wireColor} />
            </mesh>
          </group>
        ))}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.7}
      />
    </>
  );
}

/**
 * Interactive 3D Fibonacci-sphere skills cloud.
 * Drag to orbit, click any skill pill to filter the skills grid below.
 * Skill pills are projected from 3D space onto a single-root DOM overlay to avoid
 * nested ReactDOM.createRoot unmount races in React 19.
 */
export function SkillsCloud3D({
  skills,
  onSelectSkill,
  activeSkill,
}: SkillsCloud3DProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const isPausedRef = useRef(false);
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const points = useMemo<CloudPoint[]>(() => {
    const coords = fibonacciSpherePositions(skills.length, 2.35);
    return skills.map((label, idx) => ({
      label,
      position: coords[idx],
    }));
  }, [skills]);

  if (!mounted) {
    return <div className="w-full h-[340px] sm:h-[380px]" />;
  }

  const isDark = resolvedTheme !== "light";

  return (
    <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl border border-border/60 bg-card/30 backdrop-blur-sm overflow-hidden cursor-grab active:cursor-grabbing">
      <div className="absolute top-3 left-4 z-20 pointer-events-none flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-[11px] font-mono text-muted-foreground">
          Drag to rotate • Click a skill to filter
        </span>
      </div>

      <SceneCanvas camera={{ position: [0, 0, 6.2], fov: 45 }}>
        <CloudScene
          points={points}
          isDark={isDark}
          isPausedRef={isPausedRef}
          pillRefs={pillRefs}
        />
      </SceneCanvas>

      {/* Projected 2D skill pill overlay sharing the main React root */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {points.map(({ label }, idx) => {
          const isSelected =
            activeSkill && activeSkill.toLowerCase() === label.toLowerCase();
          const isHovered = hovered === label;

          return (
            <button
              key={label}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectSkill?.(label)}
              onMouseEnter={() => {
                isPausedRef.current = true;
                setHovered(label);
              }}
              onMouseLeave={() => {
                isPausedRef.current = false;
                setHovered(null);
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                opacity: 0,
                willChange: "transform, opacity",
              }}
              className={`pointer-events-auto px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border backdrop-blur-md transition-colors duration-200 cursor-pointer select-none ${
                isSelected || isHovered
                  ? "bg-accent text-accent-foreground border-accent shadow-lg shadow-cyan-500/25"
                  : "bg-card/85 text-foreground border-border/80 hover:border-accent/60"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
