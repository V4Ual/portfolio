"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Safari } from "@/components/ui/safari";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Sparkles, CheckCircle2, ArrowUpRight, Layers } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  live: string;
  image: string;
  highlights: string[];
}

export function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: "Telephonez",
      category: "E-Commerce & Service Hub",
      description:
        "Full-service Apple web application for buying certified pre-owned iPhones/iPads, trade-in device sales, and device repair bookings.",
      longDescription:
        "Telephonez is a specialized Apple hardware platform serving customers across Louisiana. Built with Next.js and Redux Toolkit, it features instant trade-in price valuation, device catalog filtering, dynamic repair appointment scheduling, and fast page loads optimized for conversion.",
      tags: ["Next.js", "React", "Redux Toolkit", "Node.js", "Express.js", "Tailwind CSS", "Material UI"],
      live: "https://telephonez.com/",
      image: "/telephonez.png",
      highlights: [
        "Interactive instant trade-in quote estimation engine",
        "Comprehensive Apple device buy, sell, & repair workflow",
        "Server-side rendered dynamic pages optimized for search visibility",
        "Responsive dark-mode UI with custom cart and service scheduling",
      ],
    },
    {
      id: 2,
      title: "AlmondStay",
      category: "Hospitality & Vacation Rental SaaS",
      description:
        "Luxury private farmhouse and villa stay booking platform for family vacations, corporate retreats, and weekend getaways.",
      longDescription:
        "AlmondStay provides a premium reservation platform for curated private farmhouses and luxury villas. Built with Next.js and high-efficiency REST APIs, it features real-time date availability calendar checks, interactive high-res property photo galleries, stay duration price calculators, and guest amenity filter controls.",
      tags: ["Next.js", "React", "Node.js", "PostgreSQL", "Tailwind CSS", "REST API", "Material UI", "Sequelize", "Redis"],
      live: "https://almondstay.com/",
      image: "/almondstay.png",
      highlights: [
        "Real-time villa availability calendar and dynamic booking calculator",
        "High-definition interactive property gallery and amenity showcases",
        "Granular property search filters by guest capacity and luxury features",
        "High-performance Next.js backend API architecture",
      ],
    },
    {
      id: 3,
      title: "Byting Korner POS Platform",
      category: "Enterprise Full-Stack Application",
      description:
        "Comprehensive POS system for multi-location franchises managing stock, live inventory, centralized pricing, and multi-user access control.",
      longDescription:
        "Engineered for high availability in retail and restaurant environments, Byting Korner provides an intuitive POS interface backed by a robust MySQL and Node.js REST API. Features include real-time stock sync across multiple franchise locations, automated daily transaction reporting, role-based authorization, and instant sales analytics.",
      tags: ["React.js", "Node.js", "Express.js", "MySQL", "Sequelize ORM", "REST API"],
      live: "https://admin.bytingkorner.co.in/login",
      image: "/bk.png",
      highlights: [
        "Centralized multi-franchise inventory tracking",
        "Sub-second transactional API endpoints",
        "Role-based access management for franchise operators",
        "Automated daily sales metrics and PDF generation",
      ],
    },
    {
      id: 4,
      title: "ILONSI Store Builder",
      category: "SaaS E-Commerce Ecosystem",
      description:
        "SaaS platform enabling creators & merchants to launch customizable online storefronts with built-in subscription management and real-time chat.",
      longDescription:
        "ILONSI empowers sellers to spin up digital storefronts within minutes. Built with React and Node.js microservices, it handles subscription payments via Stripe, live customer support chat powered by Socket.io, and customizable store templates with detailed seller analytics dashboards.",
      tags: ["React.js", "Node.js", "MySQL", "Socket.io", "Stripe API", "Redux"],
      live: "https://app.ilonsi.com",
      image: "/ilonsi.jpg",
      highlights: [
        "Instant storefront setup and domain routing",
        "Stripe payment gateway integration with recurring billing",
        "Real-time WebSocket chat between buyer and store manager",
        "Scalable database architecture for multi-tenant data isolation",
      ],
    },
    {
      id: 5,
      title: "Regionbox Gaming Store",
      category: "Modern E-Commerce Storefront",
      description:
        "High-performance gaming e-commerce platform offering gaming gear, customized controllers, skins, and hardware accessories with slick UI.",
      longDescription:
        "Designed for gaming enthusiasts, Regionbox Store features a dark-themed, ultra-responsive storefront built with Next.js, Redux state management, and Node.js REST APIs. Integrated with secure Stripe payment processing, cart optimization, and live order tracking.",
      tags: ["Next.js", "React", "Redux Toolkit", "Node.js", "MySQL", "Tailwind CSS"],
      live: "https://regionbox-store.vercel.app/login/",
      image: "/regionbox-store.png",
      highlights: [
        "Next.js App Router for optimal SEO and instant page transitions",
        "Persistent cart and wishlist state management",
        "Optimized image loading and smooth checkout workflow",
        "Interactive controller customizer showcase",
      ],
    },
    {
      id: 6,
      title: "Liveza Real-Time Video Chat",
      category: "WebRTC & Real-Time Communication",
      description:
        "Instant 1-on-1 live random video chat web application with anonymous matchmaking, crystal-clear HD video/audio streaming, and WebRTC peer-to-peer protocols.",
      longDescription:
        "Liveza is a modern, anonymous live video communication platform connecting users worldwide for real-time 1-on-1 interactions. Engineered with low-latency WebRTC peer connections and real-time WebSocket signaling, the platform delivers high-definition video/audio streaming without registration requirements, with integrated responsive controls and seamless mobile-browser optimization.",
      tags: ["WebRTC", "Socket.io", "React", "Node.js", "Express.js", "Tailwind CSS"],
      live: "https://liveza.fun/",
      image: "/liveza.jpg",
      highlights: [
        "Low-latency WebRTC peer-to-peer audio and HD video streaming",
        "Instant stranger matchmaking powered by real-time WebSocket signaling",
        "100% anonymous calling with zero signup or authentication barrier",
        "Adaptive mobile-first layout with interactive camera & mic permission controls",
      ],
    },
  ];

  const [activeId, setActiveId] = useState<number>(1);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const activeProject = projects.find((p) => p.id === activeId) ?? projects[0];

  const handleImageError = (id: number) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vishal Sharma - Full-Stack & PERN Projects",
    itemListElement: projects.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: p.title,
        applicationCategory: p.category,
        description: p.description,
        url: p.live,
        author: {
          "@type": "Person",
          name: "Vishal Sharma",
        },
      },
    })),
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />

      <div className="space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/70 pb-8">
          <div className="space-y-2 max-w-2xl">
            <BlurFade inView delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                02 / Selected Production Work
              </span>
            </BlurFade>
            <BlurFade inView delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                Shipped platforms &amp; case studies.
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.15}>
            <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
              Select any project on the left to inspect its live preview inside the browser stage, or open its architectural breakdown.
            </p>
          </BlurFade>
        </div>

        {/* INTERACTIVE SPLIT SAFARI SHOWCASE */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: PROJECT INDEX SELECTOR */}
          <div className="lg:col-span-5 space-y-2.5">
            {projects.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-card border-primary/60 shadow-lg"
                      : "bg-card/40 border-border/70 hover:bg-card/75 hover:border-border"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-primary font-semibold">
                          0{idx + 1}
                        </span>
                        <span className="text-[11px] font-mono text-muted-foreground truncate">
                          {project.category}
                        </span>
                      </div>
                      <h3
                        className={`font-bold text-base sm:text-lg transition-colors ${
                          isSelected ? "text-foreground" : "text-foreground/80"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                        isSelected ? "text-primary translate-x-0.5 -translate-y-0.5" : "text-muted-foreground/60"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: MAGICUI SAFARI LIVE STAGE */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative rounded-3xl border border-border bg-card/80 backdrop-blur-xl p-4 sm:p-6 shadow-2xl space-y-6 overflow-hidden">
              <BorderBeam
                size={220}
                duration={10}
                borderWidth={1.3}
                colorFrom="#10b981"
                colorTo="#f59e0b"
              />

              <div className="relative">
                <Safari
                  url={activeProject.live.replace(/^https?:\/\//, "")}
                  imageSrc={
                    failedImages[activeProject.id]
                      ? "/placeholder.jpg"
                      : activeProject.image
                  }
                  className="w-full drop-shadow-xl"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <Badge
                      variant="outline"
                      className="mb-1.5 border-primary/30 bg-primary/10 text-primary font-mono text-[10px]"
                    >
                      {activeProject.category}
                    </Badge>
                    <h3 className="text-2xl font-extrabold text-foreground">
                      {activeProject.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setModalProject(activeProject)}
                      className="rounded-xl border-border cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5 text-primary" />
                      <span>Case Study</span>
                    </Button>

                    <ShimmerButton
                      href={activeProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      shimmerColor="#6ee7b7"
                      borderRadius="10px"
                      background="linear-gradient(135deg, #059669, #0d9488)"
                      className="px-4 py-2 text-xs font-semibold"
                    >
                      <span className="flex items-center gap-1.5">
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </ShimmerButton>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activeProject.longDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="rounded-md bg-muted/80 text-foreground/85 font-mono text-[11px]"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CASE STUDY DIALOG */}
      <Dialog
        open={Boolean(modalProject)}
        onOpenChange={(open) => {
          if (!open) setModalProject(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-card/95 backdrop-blur-2xl border-border p-6 sm:p-8 shadow-2xl space-y-4">
          {modalProject && (
            <>
              <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-border">
                <Image
                  src={failedImages[modalProject.id] ? "/placeholder.jpg" : modalProject.image}
                  alt={modalProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  onError={() => handleImageError(modalProject.id)}
                  className="object-cover object-top"
                />
              </div>

              <DialogHeader className="space-y-1.5 text-left">
                <Badge
                  variant="outline"
                  className="w-fit border-primary/30 bg-primary/10 text-primary font-mono text-[11px] uppercase tracking-wider"
                >
                  {modalProject.category}
                </Badge>
                <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  {modalProject.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm sm:text-base leading-relaxed pt-1">
                  {modalProject.longDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 pt-1">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>Key Technical Accomplishments</span>
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {modalProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <h4 className="font-bold text-foreground text-sm">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {modalProject.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="px-3 py-1 rounded-lg bg-primary/10 border-primary/30 text-primary font-mono text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-end">
                <ShimmerButton
                  href={modalProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  shimmerColor="#6ee7b7"
                  borderRadius="12px"
                  background="linear-gradient(135deg, #059669, #0d9488)"
                  className="px-6 py-3 text-sm font-bold"
                >
                  <span className="flex items-center gap-2">
                    <span>Visit Live Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </ShimmerButton>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
