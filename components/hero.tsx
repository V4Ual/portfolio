"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AuroraText } from "@/components/ui/aurora-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { LineShadowText } from "@/components/ui/line-shadow-text";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BorderBeam } from "@/components/ui/border-beam";
import { NumberTicker } from "@/components/ui/number-ticker";
import { WordRotate } from "@/components/ui/word-rotate";
import { BlurFade } from "@/components/ui/blur-fade";
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/ui/terminal";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Badge } from "@/components/ui/badge";
import {
  Github,
  Linkedin,
  User,
  Database,
  Server,
  Globe,
  Cpu,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

function ArchitectureBeamDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const clientRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<HTMLDivElement>(null);
  const dbRef = useRef<HTMLDivElement>(null);
  const cacheRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full min-h-[250px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card/75 p-5 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          System Flow
        </span>
        <Badge
          variant="outline"
          className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px]"
        >
          PERN + Redis
        </Badge>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 py-4">
        {/* CLIENT */}
        <div
          ref={clientRef}
          className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-background/95 px-3 py-2.5 shadow-sm"
        >
          <Globe className="w-5 h-5 text-emerald-500" />
          <span className="text-[11px] font-mono font-semibold text-foreground">Next.js</span>
        </div>

        {/* API GATEWAY */}
        <div
          ref={apiRef}
          className="flex flex-col items-center gap-1.5 rounded-xl border border-primary/40 bg-background/95 px-3.5 py-3 shadow-md"
        >
          <Server className="w-5 h-5 text-primary" />
          <span className="text-[11px] font-mono font-semibold text-foreground">Node / API</span>
        </div>

        {/* DATA LAYER */}
        <div className="flex flex-col gap-3">
          <div
            ref={dbRef}
            className="flex items-center gap-2 rounded-xl border border-border bg-background/95 px-3 py-2 shadow-sm"
          >
            <Database className="w-4 h-4 text-amber-500" />
            <span className="text-[11px] font-mono font-semibold text-foreground">Postgres</span>
          </div>
          <div
            ref={cacheRef}
            className="flex items-center gap-2 rounded-xl border border-border bg-background/95 px-3 py-2 shadow-sm"
          >
            <Cpu className="w-4 h-4 text-emerald-500" />
            <span className="text-[11px] font-mono font-semibold text-foreground">Redis</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        SSR &amp; edge-cached UI, typed REST/WebSocket APIs, and indexed relational queries.
      </p>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={clientRef}
        toRef={apiRef}
        gradientStartColor="#10b981"
        gradientStopColor="#f59e0b"
        duration={3.2}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={apiRef}
        toRef={dbRef}
        curvature={-28}
        gradientStartColor="#10b981"
        gradientStopColor="#f59e0b"
        duration={3.2}
        delay={0.4}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={apiRef}
        toRef={cacheRef}
        curvature={28}
        gradientStartColor="#10b981"
        gradientStopColor="#14b8a6"
        duration={3.2}
        delay={0.8}
      />
    </div>
  );
}

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const roles = [
    "PERN Stack Developer",
    "Full-Stack Architect",
    "Backend Systems Specialist",
    "Next.js & TypeScript Engineer",
  ];

  return (
    <section id="hero" className="relative pt-28 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* EDITORIAL HEADER BLOCK */}
      <div className="max-w-4xl space-y-6">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-card border border-border shadow-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <AnimatedShinyText className="text-xs font-mono font-medium text-foreground/85 dark:text-foreground/90">
            Available for Full-Time Roles &amp; Architecture Consulting
          </AnimatedShinyText>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-foreground leading-[1.04]">
          Engineering Scalable{" "}
          <LineShadowText
            shadowColor="rgba(16, 185, 129, 0.45)"
            className="italic font-black"
          >
            Full-Stack
          </LineShadowText>{" "}
          <AuroraText
            colors={["#10b981", "#14b8a6", "#f59e0b", "#34d399"]}
            speed={1.1}
            className="font-black"
          >
            Systems.
          </AuroraText>
        </h1>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-base sm:text-lg text-muted-foreground max-w-3xl">
            <span>I&apos;m <strong className="text-foreground">Vishal Sharma</strong> —</span>
            <WordRotate
              words={roles}
              duration={2600}
              className="font-bold text-primary"
            />
          </div>
          <p className="mt-2 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Architecting production platforms across{" "}
            <span className="text-foreground font-semibold">PostgreSQL, Express.js, React, Node.js</span>, and{" "}
            <span className="text-foreground font-semibold">Next.js</span> — from multi-location POS systems to luxury booking SaaS and real-time WebRTC apps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          <InteractiveHoverButton
            href="#projects"
            className="rounded-xl border-border bg-foreground text-background hover:text-foreground px-6 py-3 text-sm font-semibold"
          >
            Explore Case Studies
          </InteractiveHoverButton>

          <ShimmerButton
            href="#contact"
            shimmerColor="#6ee7b7"
            shimmerDuration="2.8s"
            borderRadius="12px"
            background="linear-gradient(135deg, #059669, #0d9488)"
            className="px-6 py-3 text-sm font-semibold shadow-lg shadow-emerald-500/20"
          >
            <span className="flex items-center gap-2">
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </ShimmerButton>

          <div className="flex items-center gap-2 pl-1">
            <a
              href="https://github.com/V4Ual"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border bg-card hover:border-primary/60 text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/vishal-sharma-6639a322a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border bg-card hover:border-primary/60 text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 3-TILE INTERACTIVE BENTO ROW */}
      <BlurFade delay={0.28} direction="up" className="mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* TILE 1: IDENTITY + LIVE METRICS */}
          <div className="lg:col-span-4 relative rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 flex flex-col justify-between gap-5 overflow-hidden">
            <BorderBeam
              size={160}
              duration={9}
              borderWidth={1.2}
              colorFrom="#10b981"
              colorTo="#f59e0b"
            />

            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-border shrink-0 bg-muted">
                {!imgError ? (
                  <Image
                    src="/photo.png"
                    alt="Vishal Sharma"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="80px"
                    onError={() => setImgError(true)}
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                )}
              </div>

              <div className="space-y-1 min-w-0">
                <h2 className="font-bold text-lg text-foreground truncate">
                  Vishal Sharma
                </h2>
                <p className="text-xs font-mono text-primary">
                  PERN &amp; Next.js Engineer
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>Surat, India • Remote Ready</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-border/70">
              <div className="rounded-xl bg-background/80 border border-border/70 p-3">
                <div className="text-xl font-extrabold text-foreground">
                  <NumberTicker value={3} delay={0.1} className="text-foreground" />+
                </div>
                <p className="text-[11px] text-muted-foreground">Years Exp.</p>
              </div>
              <div className="rounded-xl bg-background/80 border border-border/70 p-3">
                <div className="text-xl font-extrabold text-foreground">
                  <NumberTicker value={6} delay={0.2} className="text-foreground" />+
                </div>
                <p className="text-[11px] text-muted-foreground">Live Apps</p>
              </div>
              <div className="rounded-xl bg-background/80 border border-border/70 p-3">
                <div className="text-xl font-extrabold text-foreground">
                  <NumberTicker value={35} delay={0.3} className="text-foreground" />%
                </div>
                <p className="text-[11px] text-muted-foreground">Faster SQL</p>
              </div>
            </div>
          </div>

          {/* TILE 2: INTERACTIVE TERMINAL */}
          <div className="lg:col-span-4 flex">
            <Terminal className="max-w-none max-h-none bg-card/85 border-border shadow-sm font-mono text-xs">
              <TypingAnimation duration={32} className="text-emerald-500 font-semibold">
                $ npx inspect-stack --engineer=vishal
              </TypingAnimation>
              <AnimatedSpan className="text-muted-foreground">
                ✔ Next.js App Router + React 19 + TypeScript
              </AnimatedSpan>
              <AnimatedSpan className="text-muted-foreground">
                ✔ Node.js, Express.js, NestJS &amp; Socket.io
              </AnimatedSpan>
              <AnimatedSpan className="text-muted-foreground">
                ✔ PostgreSQL, MySQL, MongoDB &amp; Redis
              </AnimatedSpan>
              <AnimatedSpan className="text-amber-500">
                ⚡ API latency reduced by 35%+ in prod
              </AnimatedSpan>
              <AnimatedSpan className="text-emerald-500 font-semibold">
                Ready for full-stack architecture &amp; delivery.
              </AnimatedSpan>
            </Terminal>
          </div>

          {/* TILE 3: ANIMATED BEAM SYSTEM FLOW */}
          <div className="lg:col-span-4 flex">
            <ArchitectureBeamDiagram />
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
