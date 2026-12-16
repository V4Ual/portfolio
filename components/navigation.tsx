"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  Search,
  Home,
  User,
  FolderGit2,
  Layers,
  Briefcase,
  BookOpen,
  Mail,
  FileText,
} from "lucide-react";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Dock, DockIcon } from "@/components/ui/dock";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { CommandMenu } from "@/components/CommandMenu";

export function Navigation() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const getScrollY = () =>
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    const handleScroll = (event?: Event) => {
      const target = event?.target;
      const targetScroll =
        target instanceof HTMLElement ? target.scrollTop : 0;
      const currentScroll = Math.max(getScrollY(), targetScroll);

      setScrolled(currentScroll > 24);
      const sections = ["hero", "about", "projects", "skills", "experience", "blog", "contact"];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom > 220) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, [pathname]);

  const isBlogPage = pathname.startsWith("/blog");

  const navItems = [
    { label: "About", href: "/#about", id: "about", icon: User },
    { label: "Projects", href: "/#projects", id: "projects", icon: FolderGit2 },
    { label: "Skills", href: "/#skills", id: "skills", icon: Layers },
    { label: "Experience", href: "/#experience", id: "experience", icon: Briefcase },
    { label: "Blog", href: "/blog", id: "blog", icon: BookOpen },
    { label: "Contact", href: "/#contact", id: "contact", icon: Mail },
  ];

  return (
    <>
      <ScrollProgress className="top-0 z-[60] h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400" />
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />

      {/* STUDIO TOP BAR */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border/80 shadow-md"
            : "bg-background/80 backdrop-blur-md border-b border-border/30"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* LEFT MONOGRAM + STATUS */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="relative w-9 h-9 rounded-lg overflow-hidden border border-border/80 bg-card shrink-0 shadow-xs group-hover:border-primary/60 transition-colors">
                <Image
                  src="/logo.png"
                  alt="Vishal Sharma Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </span>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-bold text-sm tracking-tight text-foreground">
                  Vishal Sharma
                </span>
                <span className="text-[11px] font-mono text-muted-foreground mt-0.5">
                  PERN &amp; Next.js Engineer
                </span>
              </div>
            </Link>

            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open to Work</span>
            </span>
          </div>

          {/* CENTER STUDIO LINKS */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                (item.id === "blog" && isBlogPage) ||
                (!isBlogPage && activeSection === item.id);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="studioNavUnderline"
                      className="absolute inset-x-2.5 -bottom-[1px] h-0.5 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              title="Open command menu (Ctrl+K)"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/80 hover:bg-muted border border-border text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-primary" />
              <span className="sr-only sm:not-sr-only">Search</span>
              <kbd
                aria-hidden="true"
                className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
              >
                ⌘K
              </kbd>
            </button>

            {mounted ? (
              <AnimatedThemeToggler
                variant="circle"
                duration={450}
                theme={resolvedTheme === "dark" ? "dark" : "light"}
                onThemeChange={(next) => setTheme(next)}
                className="w-9 h-9 rounded-lg border border-border bg-card/80 hover:bg-muted flex items-center justify-center text-foreground transition-colors cursor-pointer [&_svg]:size-4"
                aria-label="Toggle theme"
              />
            ) : (
              <div className="w-9 h-9 rounded-lg border border-border bg-card/80" />
            )}

            <a
              href="/Vishal_Sharma_MERN.pdf?v=3"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg bg-card border border-border text-foreground hover:text-primary transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="md:hidden border-t border-border bg-background/95 backdrop-blur-2xl px-4 py-4 space-y-2 shadow-xl"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium text-foreground"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-primary" />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">→</span>
                  </Link>
                );
              })}
              <a
                href="/Vishal_Sharma_MERN.pdf?v=3"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-2 w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-xs text-center block"
              >
                Open Resume PDF
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* FLOATING DESKTOP DOCK */}
      <div className="hidden lg:block fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
        <TooltipProvider delayDuration={80}>
          <Dock
            iconSize={36}
            iconMagnification={50}
            className="mt-0 h-13 px-3 rounded-2xl bg-background/80 backdrop-blur-2xl border border-border/80 shadow-2xl"
          >
            <DockIcon className="hover:bg-primary/15 text-foreground">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/#hero" aria-label="Home" className="flex items-center justify-center w-full h-full">
                    <Home className="w-4 h-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Home</TooltipContent>
              </Tooltip>
            </DockIcon>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                (item.id === "blog" && isBlogPage) ||
                (!isBlogPage && activeSection === item.id);
              return (
                <DockIcon
                  key={item.id}
                  className={
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "hover:bg-primary/15 text-foreground"
                  }
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href={item.href}
                        aria-label={item.label}
                        className="flex items-center justify-center w-full h-full"
                      >
                        <Icon className="w-4 h-4" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>{item.label}</TooltipContent>
                  </Tooltip>
                </DockIcon>
              );
            })}

            <Separator orientation="vertical" className="h-6 mx-1" />

            <DockIcon className="hover:bg-primary/15 text-foreground">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={() => setCommandOpen(true)}
                    aria-label="Quick Search"
                    className="flex items-center justify-center w-full h-full cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Command Menu (⌘K)</TooltipContent>
              </Tooltip>
            </DockIcon>
          </Dock>
        </TooltipProvider>
      </div>
    </>
  );
}
