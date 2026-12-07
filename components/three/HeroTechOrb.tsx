"use client";

import React, { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";

function TechOrbScene({ isDark }: { isDark: boolean }) {
  const outerShellRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += delta * 0.18;
      outerShellRef.current.rotation.x += delta * 0.08;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.25;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += delta * 0.28;
      satellitesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
    state.camera.position.x += (mouseRef.current.x * 0.35 - state.camera.position.x) * 0.04;
    state.camera.position.y += (mouseRef.current.y * 0.25 - state.camera.position.y) * 0.04;
  });

  const electricBlue = isDark ? "#38bdf8" : "#0284c7";
  const midnightPurple = isDark ? "#a855f7" : "#6366f1";

  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <directionalLight position={[4, 4, 4]} intensity={1.6} color={electricBlue} />
      <pointLight position={[-4, -3, -2]} intensity={1.4} color={midnightPurple} />
      <pointLight position={[2, -4, 3]} intensity={0.9} color={electricBlue} />

      <Float speed={2} rotationIntensity={0.35} floatIntensity={0.55}>
        <group>
          {/* Inner distorted metallic-glass core */}
          <mesh>
            <icosahedronGeometry args={[1.12, 4]} />
            <MeshDistortMaterial
              color={electricBlue}
              emissive={midnightPurple}
              emissiveIntensity={isDark ? 0.5 : 0.22}
              roughness={0.15}
              metalness={0.85}
              distort={0.3}
              speed={2.2}
            />
          </mesh>

          {/* Outer geodesic wireframe shell */}
          <mesh ref={outerShellRef}>
            <icosahedronGeometry args={[1.55, 1]} />
            <meshBasicMaterial
              color={electricBlue}
              wireframe
              transparent
              opacity={isDark ? 0.32 : 0.42}
            />
          </mesh>

          {/* Orbiting ring 1 (Electric Blue) */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[1.95, 0.018, 16, 100]} />
            <meshBasicMaterial
              color={electricBlue}
              transparent
              opacity={isDark ? 0.65 : 0.55}
            />
          </mesh>

          {/* Orbiting ring 2 (Midnight Purple) */}
          <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.4, 0]}>
            <torusGeometry args={[2.22, 0.015, 16, 100]} />
            <meshBasicMaterial
              color={midnightPurple}
              transparent
              opacity={isDark ? 0.5 : 0.4}
            />
          </mesh>

          {/* Floating metallic geometric satellites */}
          <group ref={satellitesRef}>
            <mesh position={[2.05, 0.45, 0.3]}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial color={electricBlue} metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[-1.95, -0.55, -0.4]}>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial color={midnightPurple} metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[0.3, 1.9, -0.8]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.1} />
            </mesh>
          </group>
        </group>
      </Float>

      <Sparkles
        count={42}
        scale={5.4}
        size={2}
        speed={0.4}
        opacity={isDark ? 0.65 : 0.45}
        color={electricBlue}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.65}
      />
    </>
  );
}

/**
 * Interactive 3D glowing tech orb centerpiece for the Hero section.
 * Users can drag to rotate; falls back cleanly if WebGL is unavailable.
 */
export function HeroTechOrb({ className = "w-full h-full" }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={className} />;
  }

  const isDark = resolvedTheme !== "light";

  return (
    <div className={`relative cursor-grab active:cursor-grabbing ${className}`}>
      <SceneCanvas camera={{ position: [0, 0, 5.4], fov: 45 }}>
        <TechOrbScene isDark={isDark} />
      </SceneCanvas>
    </div>
  );
}
