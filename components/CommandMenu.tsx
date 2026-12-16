"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  User,
  Code2,
  FolderGit2,
  Briefcase,
  BookOpen,
  Mail,
  Sun,
  Moon,
  Copy,
  FileText,
  Github,
  Linkedin,
  Home,
} from "lucide-react";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navigateTo = (href: string) => {
    onOpenChange(false);
    if (href.startsWith("/#") && pathname === "/") {
      const id = href.slice(2);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(href);
  };

  const copyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText("visrma53@gmail.com");
      toast.success("Email copied to clipboard!");
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Quick Navigation"
      description="Jump to portfolio sections, links, or quick actions."
      className="border-border/80 bg-card/95 backdrop-blur-2xl shadow-2xl"
    >
      <CommandInput placeholder="Search sections, resume, or actions..." />
      <CommandList>
        <CommandEmpty>No matching commands found.</CommandEmpty>

        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => navigateTo("/#hero")}>
            <Home className="text-accent" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/#about")}>
            <User className="text-accent" />
            <span>About</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/#skills")}>
            <Code2 className="text-accent" />
            <span>Skills &amp; Tech Stack</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/#projects")}>
            <FolderGit2 className="text-accent" />
            <span>Featured Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/#experience")}>
            <Briefcase className="text-accent" />
            <span>Work Experience</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/blog")}>
            <BookOpen className="text-accent" />
            <span>Technical Blog</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/#contact")}>
            <Mail className="text-accent" />
            <span>Contact</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={copyEmail}>
            <Copy className="text-accent" />
            <span>Copy Email (visrma53@gmail.com)</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open("/Vishal_Sharma_MERN.pdf?v=3", "_blank", "noopener,noreferrer");
            }}
          >
            <FileText className="text-accent" />
            <span>Open Resume PDF</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              onOpenChange(false);
            }}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="text-amber-400" />
            ) : (
              <Moon className="text-sky-400" />
            )}
            <span>Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Theme</span>
            <CommandShortcut>Theme</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Social">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open("https://github.com/V4Ual", "_blank", "noopener,noreferrer");
            }}
          >
            <Github />
            <span>GitHub (@V4Ual)</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open(
                "https://www.linkedin.com/in/vishal-sharma-6639a322a/",
                "_blank",
                "noopener,noreferrer"
              );
            }}
          >
            <Linkedin />
            <span>LinkedIn Profile</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
