"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Marquee } from "@/components/ui/marquee";
import { BlurFade } from "@/components/ui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Code2,
  Server,
  Database,
  Cloud,
  Terminal,
  Search,
  Atom,
  Globe,
  FileCode,
  Palette,
  Layers,
  Zap,
  Cpu,
  ShieldCheck,
  Workflow,
  Radio,
  Table,
  Box,
  GitBranch,
  RefreshCw,
  Send,
} from "lucide-react";

const SkillsCloud3D = dynamic(
  () => import("./three/SkillsCloud3D").then((mod) => mod.SkillsCloud3D),
  { ssr: false }
);

const levelProgress: Record<string, number> = {
  Expert: 95,
  Advanced: 86,
  Intermediate: 74,
  Basic: 58,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [show3DCloud, setShow3DCloud] = useState(false);

  const skillCategories = [
    {
      category: "Frontend",
      icon: Code2,
      skills: [
        { name: "React", level: "Expert", icon: Atom },
        { name: "Next.js", level: "Advanced", icon: Globe },
        { name: "TypeScript", level: "Advanced", icon: FileCode },
        { name: "Tailwind CSS", level: "Expert", icon: Palette },
        { name: "Redux Toolkit", level: "Advanced", icon: Layers },
        { name: "Framer Motion", level: "Advanced", icon: Zap },
      ],
    },
    {
      category: "Backend",
      icon: Server,
      skills: [
        { name: "Node.js", level: "Expert", icon: Server },
        { name: "Express.js", level: "Expert", icon: Cpu },
        { name: "NestJS", level: "Intermediate", icon: ShieldCheck },
        { name: "RESTful APIs", level: "Expert", icon: Globe },
        { name: "GraphQL", level: "Intermediate", icon: Workflow },
        { name: "Socket.io", level: "Advanced", icon: Radio },
      ],
    },
    {
      category: "Databases & ORM",
      icon: Database,
      skills: [
        { name: "MongoDB", level: "Expert", icon: Database },
        { name: "Mongoose", level: "Expert", icon: Database },
        { name: "MySQL", level: "Advanced", icon: Database },
        { name: "PostgreSQL", level: "Advanced", icon: Database },
        { name: "Sequelize", level: "Advanced", icon: Table },
        { name: "Drizzle ORM", level: "Intermediate", icon: Table },
      ],
    },
    {
      category: "DevOps & Tools",
      icon: Cloud,
      skills: [
        { name: "Docker", level: "Advanced", icon: Box },
        { name: "AWS (EC2, S3)", level: "Intermediate", icon: Cloud },
        { name: "Git & GitHub", level: "Expert", icon: GitBranch },
        { name: "CI/CD", level: "Intermediate", icon: RefreshCw },
        { name: "Nginx", level: "Intermediate", icon: Server },
        { name: "Postman", level: "Expert", icon: Send },
      ],
    },
    {
      category: "Languages",
      icon: Terminal,
      skills: [
        { name: "JavaScript", level: "Expert", icon: Code2 },
        { name: "TypeScript", level: "Advanced", icon: FileCode },
        { name: "SQL", level: "Advanced", icon: Database },
        { name: "Python", level: "Basic", icon: Terminal },
      ],
    },
  ];

  const categories = ["All", ...skillCategories.map((c) => c.category)];

  const allSkillsFlat = useMemo(() => {
    const seen = new Set<string>();
    return skillCategories.flatMap((c) =>
      c.skills
        .filter((s) => {
          if (seen.has(s.name)) return false;
          seen.add(s.name);
          return true;
        })
        .map((s) => ({ ...s, category: c.category }))
    );
  }, []);

  const allSkillNames = useMemo(() => allSkillsFlat.map((s) => s.name), [allSkillsFlat]);

  const filteredSkills = useMemo(() => {
    return skillCategories.flatMap((cat) => {
      if (activeCategory !== "All" && cat.category !== activeCategory) return [];
      return cat.skills
        .filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
        .map((s) => ({ ...s, category: cat.category }));
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 border-y border-border/70 bg-card/25">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/70 pb-8">
          <div className="space-y-2 max-w-2xl">
            <BlurFade inView delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                03 / Technical Matrix
              </span>
            </BlurFade>
            <BlurFade inView delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                Tools &amp; engineering stack.
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView delay={0.15}>
            <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
              Filter by discipline or search any technology across frontend, backend services, relational databases, and cloud infrastructure.
            </p>
          </BlurFade>
        </div>

        {/* MARQUEE STRIP */}
        <div className="relative overflow-hidden rounded-xl border border-border/70 bg-background/70 py-2">
          <Marquee pauseOnHover className="[--duration:30s]">
            {allSkillsFlat.map((skill) => {
              const Icon = skill.icon;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery((prev) =>
                      prev.toLowerCase() === skill.name.toLowerCase() ? "" : skill.name
                    );
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-card border border-border hover:border-primary/60 text-xs font-mono text-foreground transition-colors cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent" />
        </div>

        {/* CATEGORY FILTER & SEARCH CONTROLS */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Skill categories"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-background/80 border border-border p-1 w-full lg:w-auto"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 w-full lg:w-auto">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShow3DCloud((prev) => !prev)}
              className="rounded-lg text-xs font-mono cursor-pointer shrink-0"
            >
              {show3DCloud ? "Hide 3D View" : "3D Sphere View"}
            </Button>

            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                type="text"
                placeholder="Search technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 bg-background/80 border-border text-xs"
              />
            </div>
          </div>
        </div>

        {show3DCloud && (
          <SkillsCloud3D
            skills={allSkillNames}
            activeSkill={searchQuery}
            onSelectSkill={(skill) => {
              setActiveCategory("All");
              setSearchQuery((prev) =>
                prev.toLowerCase() === skill.toLowerCase() ? "" : skill
              );
            }}
          />
        )}

        {/* STUDIO SKILL MATRIX */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill, idx) => {
            const Icon = skill.icon || Code2;
            const pct = levelProgress[skill.level] ?? 75;
            return (
              <div
                key={`${skill.category}-${skill.name}-${idx}`}
                className="rounded-xl border border-border bg-card/75 p-4 space-y-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">
                        {skill.name}
                      </p>
                      <p className="text-[11px] font-mono text-muted-foreground truncate">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-mono shrink-0">
                    {skill.level}
                  </Badge>
                </div>

                <Progress
                  value={pct}
                  aria-label={`${skill.name} proficiency (${pct}%)`}
                  className="h-1.5"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
