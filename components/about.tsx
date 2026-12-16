"use client";

import React from "react";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import { Badge } from "@/components/ui/badge";
import {
  Layers,
  Database,
  Cloud,
  Gauge,
  Atom,
  Server,
  Globe,
  Box,
  Cpu,
  Terminal,
} from "lucide-react";

export function About() {
  const pillars = [
    "Stripe Billing",
    "WebRTC",
    "Socket.io",
    "Redis Caching",
    "Docker",
    "AWS EC2 & S3",
    "Nginx",
    "CI/CD",
    "JWT / OAuth2",
    "Prisma & Sequelize",
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/70 pb-8">
          <div className="space-y-2 max-w-2xl">
            <BlurFade inView delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                01 / Engineering Approach
              </span>
            </BlurFade>
            <BlurFade inView delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                Built for speed, scale &amp; reliability.
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.15}>
            <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
              3+ years shipping end-to-end systems—from multi-franchise POS software to multi-tenant SaaS platforms and luxury reservation portals.
            </p>
          </BlurFade>
        </div>

        {/* MAGICUI BENTO GRID */}
        <BentoGrid className="lg:grid-cols-3 auto-rows-[21rem]">
          {/* TILE 1: ORBITING FULL-STACK CORE */}
          <BentoCard
            name="End-to-End PERN & Next.js Architecture"
            className="lg:col-span-2 bg-card/65 border border-border/80"
            Icon={Layers}
            description="Unified frontend & backend systems using React, Next.js App Router, Node.js, Express.js, and TypeScript."
            href="#projects"
            cta="See shipped platforms"
            background={
              <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-14 overflow-hidden opacity-85 [mask-image:linear-gradient(to_top,transparent_15%,#000_75%)]">
                <div className="relative flex h-[280px] w-[280px] items-center justify-center">
                  <div className="z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/40 bg-card shadow-md font-mono font-bold text-xs text-primary">
                    PERN
                  </div>
                  <OrbitingCircles radius={68} duration={18} iconSize={34}>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Atom className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Server className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Database className="w-4 h-4 text-amber-500" />
                    </div>
                  </OrbitingCircles>
                  <OrbitingCircles radius={116} duration={26} reverse iconSize={36}>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Globe className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Box className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Cpu className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="flex size-full items-center justify-center rounded-full border border-border bg-card shadow-xs">
                      <Terminal className="w-4 h-4 text-foreground" />
                    </div>
                  </OrbitingCircles>
                </div>
              </div>
            }
          />

          {/* TILE 2: LATENCY & PERFORMANCE */}
          <BentoCard
            name="Query & API Latency Optimization"
            className="lg:col-span-1 bg-card/65 border border-border/80"
            Icon={Gauge}
            description="Indexed PostgreSQL & MySQL schemas with Redis caching, cutting response latency by 35%+."
            href="#experience"
            cta="View career impact"
            background={
              <div className="absolute inset-x-0 top-6 flex flex-col items-center justify-center gap-1 opacity-25 group-hover:opacity-45 transition-opacity">
                <span className="text-6xl font-black tracking-tighter text-primary">
                  -<NumberTicker value={35} className="text-primary" />%
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  API Response Time
                </span>
              </div>
            }
          />

          {/* TILE 3: DATABASE SYSTEMS */}
          <BentoCard
            name="Relational & Multi-Tenant Data Design"
            className="lg:col-span-1 bg-card/65 border border-border/80"
            Icon={Database}
            description="Clean schemas, ORM migrations, and transactional integrity with PostgreSQL, MySQL, MongoDB, Sequelize, and Prisma."
            href="#skills"
            cta="Explore data stack"
            background={
              <div className="absolute inset-x-4 top-6 grid grid-cols-2 gap-2 opacity-60 [mask-image:linear-gradient(to_top,transparent_10%,#000_90%)]">
                {["PostgreSQL", "MySQL", "MongoDB", "Redis"].map((db) => (
                  <div
                    key={db}
                    className="rounded-lg border border-border bg-background/80 px-3 py-2 text-xs font-mono text-muted-foreground"
                  >
                    {db}
                  </div>
                ))}
              </div>
            }
          />

          {/* TILE 4: CLOUD, REALTIME & SAAS */}
          <BentoCard
            name="Cloud Infrastructure, Real-Time & SaaS"
            className="lg:col-span-2 bg-card/65 border border-border/80"
            Icon={Cloud}
            description="Production deployments with Docker, AWS EC2/S3, Nginx, Stripe billing, Socket.io chat, and WebRTC video streaming."
            href="#contact"
            cta="Work together"
            background={
              <div className="absolute inset-x-6 top-6 flex flex-wrap gap-2 opacity-75 [mask-image:linear-gradient(to_top,transparent_5%,#000_85%)]">
                {pillars.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="rounded-lg border-border bg-background/85 px-3 py-1.5 text-xs font-mono text-foreground/80"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            }
          />
        </BentoGrid>
      </div>
    </section>
  );
}
