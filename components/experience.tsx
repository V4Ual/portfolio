"use client";

import React, { useState } from "react";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      id: "exp-1",
      role: "PERN Stack Developer",
      company: "Webforest LLP",
      location: "Surat, India",
      period: "Aug 2025 - Oct 2026",
      status: "Current Role",
      description:
        "Building end-to-end full-stack web modules, optimizing backend REST services, and engineering responsive React interfaces.",
      achievements: [
        "Architecting and delivering enterprise web applications including Telephonez (Apple Device Buy/Sell/Repair Hub) and AlmondStay (Luxury Villa Booking Platform).",
        "Architected scalable PERN modules handling complex business workflows and real-time state.",
        "Optimized PostgreSQL & MySQL queries, reducing API response latency by over 35%.",
        "Collaborated with cross-functional product and UI/UX engineering teams.",
      ],
      skills: ["Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "Sequelize", "Material UI", "Redux"],
    },
    {
      id: "exp-2",
      role: "Freelance Full-Stack Developer",
      company: "Xvantage Infotech",
      location: "Remote / Contract",
      period: "Mar 2025 - Jul 2025",
      status: "Contract",
      description:
        "Delivered custom PERN stack solutions for international and domestic enterprise clients.",
      achievements: [
        "Developed and managed a POS (Point of Sale) system with inventory management, sales tracking, and order processing.",
        "Built administrative dashboards to manage products, stock levels, transactions, and franchise operations.",
        "Developed and optimized REST APIs using Node.js, Express.js, and MySQL to support reliable POS and inventory workflows.",
        "Managed backend architecture, database design, and end-to-end application development to improve operational efficiency.",
      ],
      skills: ["Next.js", "React", "Node.js", "Stripe", "AWS S3", "Tailwind CSS"],
    },
    {
      id: "exp-3",
      role: "Node.js Backend Developer",
      company: "White Orange Software",
      location: "Surat, India",
      period: "Sep 2022 - Mar 2025",
      status: "2.5 Years",
      description:
        "Specialized in backend service architecture, REST API engineering, and database optimization.",
      achievements: [
        "Designed relational database schemas (MySQL, PostgreSQL) with optimized indexing strategies.",
        "Built OAuth2 authentication, JWT security layers, and rate-limiting middleware.",
        "Managed cloud server infrastructure, Docker deployment, and Nginx reverse proxy configuration.",
      ],
      skills: ["Node.js", "Express.js", "MySQL", "PostgreSQL", "Docker", "Nginx", "Redis"],
    },
  ];

  const [openRole, setOpenRole] = useState<string>("exp-1");

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* LEFT STICKY OVERVIEW */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-2">
            <BlurFade inView delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                04 / Career History
              </span>
            </BlurFade>
            <BlurFade inView delay={0.1}>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                3+ years building production systems.
              </h2>
            </BlurFade>
          </div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            From backend infrastructure and relational database architecture to full-stack Next.js product delivery across agencies and enterprise clients.
          </p>

          <div className="space-y-2 pt-2">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Jump to Role
            </p>
            <div className="flex flex-col gap-2">
              {experiences.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setOpenRole(exp.id)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                    openRole === exp.id
                      ? "bg-card border-primary/60 text-foreground font-semibold shadow-sm"
                      : "bg-card/40 border-border/70 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{exp.company}</span>
                  <span className="font-mono text-[11px] text-primary">{exp.period.split(" - ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT ACCORDION TIMELINE */}
        <div className="lg:col-span-8">
          <Accordion
            type="single"
            collapsible
            value={openRole}
            onValueChange={(val) => {
              if (val) setOpenRole(val);
            }}
            className="space-y-4"
          >
            {experiences.map((exp) => (
              <AccordionItem
                key={exp.id}
                value={exp.id}
                className="relative overflow-hidden rounded-2xl border border-border bg-card/75 backdrop-blur-xl px-5 sm:px-7 py-2 shadow-sm"
              >
                {exp.id === "exp-1" && (
                  <BorderBeam
                    size={180}
                    duration={9}
                    borderWidth={1.2}
                    colorFrom="#10b981"
                    colorTo="#f59e0b"
                  />
                )}

                <AccordionTrigger className="hover:no-underline py-4 cursor-pointer">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full pr-4 text-left">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className="border-primary/30 bg-primary/10 text-primary font-mono text-[10px] uppercase"
                        >
                          {exp.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-primary" />
                        <span>{exp.company}</span>
                      </p>
                    </div>

                    <Badge
                      variant="secondary"
                      className="w-fit font-mono text-xs px-3 py-1 bg-muted/80 border border-border"
                    >
                      <Calendar className="w-3 h-3 mr-1.5 text-primary" />
                      {exp.period}
                    </Badge>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pt-2 pb-6 space-y-5 border-t border-border/60">
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-3">
                    {exp.description}
                  </p>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                      Key Accomplishments
                    </h4>
                    <div className="space-y-2">
                      {exp.achievements.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs px-2.5 py-0.5 rounded-md bg-primary/10 border-primary/25 text-primary font-mono"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
