"use client";

import dynamic from "next/dynamic";

export const DynamicParticleField3D = dynamic(
  () => import("./ParticleField3D").then((mod) => mod.ParticleField3D),
  { ssr: false }
);
