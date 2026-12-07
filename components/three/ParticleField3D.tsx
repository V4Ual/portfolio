"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";

function ParticlesScene({ isDark, reducedMotion }: { isDark: boolean; reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const secondaryRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const count = useMemo(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return 450;
    }
    return 950;
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      scrollRef.current = window.scrollY * 0.0008;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const [positions, secondaryPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const secCount = Math.floor(count / 4);
    const sec = new Float32Array(secCount * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 22;
      pos[i3 + 1] = (Math.random() - 0.5) * 22;
      pos[i3 + 2] = (Math.random() - 0.5) * 16;
    }

    for (let i = 0; i < secCount; i++) {
      const i3 = i * 3;
      sec[i3] = (Math.random() - 0.5) * 18;
      sec[i3 + 1] = (Math.random() - 0.5) * 18;
      sec[i3 + 2] = (Math.random() - 0.5) * 12;
    }

    return [pos, sec];
  }, [count]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    // Smooth scroll-based camera depth & vertical drift
    const targetCamZ = 7 - Math.min(scrollRef.current * 1.4, 1.8);
    const targetCamY = -scrollRef.current * 0.9;
    state.camera.position.z += (targetCamZ - state.camera.position.z) * 0.05;
    state.camera.position.y += (targetCamY - state.camera.position.y) * 0.05;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.025 + mouseRef.current.x * 0.09;
      pointsRef.current.rotation.x =
        Math.sin(t * 0.02) * 0.05 + mouseRef.current.y * 0.07 + scrollRef.current * 0.5;
    }

    if (secondaryRef.current) {
      secondaryRef.current.rotation.y = -t * 0.018 + mouseRef.current.x * 0.05;
      secondaryRef.current.rotation.z += delta * 0.012;
    }
  });

  const primaryColor = isDark ? "#38bdf8" : "#0284c7";
  const secondaryColor = isDark ? "#a855f7" : "#6366f1";

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color={primaryColor}
          transparent
          opacity={isDark ? 0.65 : 0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <points ref={secondaryRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[secondaryPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color={secondaryColor}
          transparent
          opacity={isDark ? 0.42 : 0.25}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

/**
 * Full-screen fixed 3D ambient particle starfield that responds to mouse & scroll.
 */
export function ParticleField3D() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme !== "light";

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      aria-hidden="true"
    >
      <SceneCanvas camera={{ position: [0, 0, 7], fov: 55 }}>
        <ParticlesScene isDark={isDark} reducedMotion={reducedMotion} />
      </SceneCanvas>
    </div>
  );
}
