"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Github, Linkedin, Mail, FileText, MapPin } from "lucide-react";

export function Footer() {
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card/30 relative overflow-hidden pt-16 pb-24 lg:pb-28 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* TOP 3-COLUMN STUDIO DIRECTORY */}
        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="relative w-9 h-9 rounded-lg overflow-hidden border border-border/80 bg-card shrink-0 shadow-xs">
                <Image
                  src="/logo.png"
                  alt="Vishal Sharma Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </span>
              <span className="font-bold text-lg tracking-tight text-foreground">
                Vishal Sharma
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Full-Stack Software Engineer building production PERN &amp; Next.js applications, scalable APIs, and relational database architectures.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Surat, India
              </span>
              {timeString && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted border border-border">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  IST {timeString}
                </span>
              )}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#about" className="text-foreground/80 hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="text-foreground/80 hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="text-foreground/80 hover:text-primary transition-colors">
                  Tech Stack
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="text-foreground/80 hover:text-primary transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-foreground/80 hover:text-primary transition-colors">
                  Technical Blog
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
              Connect
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://github.com/V4Ual"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/70 hover:border-primary/60 text-xs font-medium text-foreground transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-primary" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/vishal-sharma-6639a322a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/70 hover:border-primary/60 text-xs font-medium text-foreground transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-primary" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:visrma53@gmail.com"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/70 hover:border-primary/60 text-xs font-medium text-foreground transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-primary" />
                <span>Email</span>
              </a>
              <a
                href="/Vishal_Sharma_MERN.pdf?v=3"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/70 hover:border-primary/60 text-xs font-medium text-foreground transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-primary" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* ARCHITECTURAL WORDMARK */}
        <div className="border-t border-border/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-2xl sm:text-4xl font-black tracking-tighter text-foreground/15 select-none">
            VISHAL SHARMA
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Vishal Sharma</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:border-primary/60 text-foreground transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-primary" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
