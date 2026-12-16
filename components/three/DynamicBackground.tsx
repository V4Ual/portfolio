"use client";

import dynamic from "next/dynamic";
import { useIdleMount } from "@/hooks/use-idle-mount";

const ParticleField3D = dynamic(
  () => import("./ParticleField3D").then((mod) => mod.ParticleField3D),
  { ssr: false }
);

export function DynamicParticleField3D() {
  const ready = useIdleMount();

  if (!ready) return null;
  return <ParticleField3D />;
}
