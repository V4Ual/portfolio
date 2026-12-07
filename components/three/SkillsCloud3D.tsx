"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";

interface SkillsCloud3DProps {
  skills: string[];
  onSelectSkill?: (skill: string) => void;
  activeSkill?: string;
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
  skills,
  onSelectSkill,
  activeSkill,
  isDark,
}: SkillsCloud3DProps & { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const points = useMemo(() => {
    const coords = fibonacciSpherePositions(skills.length, 2.35);
    return skills.map((label, idx) => ({
      label,
      position: coords[idx],
    }));
  }, [skills]);

  useFrame((_, delta) => {
    if (groupRef.current && !hovered) {
      groupRef.current.rotation.y += delta * 0.14;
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

        {points.map(({ label, position }) => {
          const isSelected =
            activeSkill && activeSkill.toLowerCase() === label.toLowerCase();
          const isHovered = hovered === label;

          return (
            <group key={label} position={position}>
              <mesh>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshBasicMaterial color={wireColor} />
              </mesh>
              <Html center distanceFactor={7.5}>
                <button
                  type="button"
                  onClick={() => onSelectSkill?.(label)}
                  onMouseEnter={() => setHovered(label)}
                  onMouseLeave={() => setHovered(null)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border backdrop-blur-md transition-all duration-200 cursor-pointer select-none ${
                    isSelected || isHovered
                      ? "bg-accent text-accent-foreground border-accent scale-110 shadow-lg shadow-cyan-500/25"
                      : "bg-card/85 text-foreground border-border/80 hover:border-accent/60"
                  }`}
                >
                  {label}
                </button>
              </Html>
            </group>
          );
        })}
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
 */
export function SkillsCloud3D({
  skills,
  onSelectSkill,
  activeSkill,
}: SkillsCloud3DProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-[340px] sm:h-[380px]" />;
  }

  const isDark = resolvedTheme !== "light";

  return (
    <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl border border-border/60 bg-card/30 backdrop-blur-sm overflow-hidden cursor-grab active:cursor-grabbing">
      <div className="absolute top-3 left-4 z-10 pointer-events-none flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-[11px] font-mono text-muted-foreground">
          Drag to rotate • Click a skill to filter
        </span>
      </div>
      <SceneCanvas camera={{ position: [0, 0, 6.2], fov: 45 }}>
        <CloudScene
          skills={skills}
          onSelectSkill={onSelectSkill}
          activeSkill={activeSkill}
          isDark={isDark}
        />
      </SceneCanvas>
    </div>
  );
}
