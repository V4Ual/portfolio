"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Meteors } from "@/components/ui/meteors";
import { BlurFade } from "@/components/ui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  MapPin,
} from "lucide-react";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("Full-Time Role");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("visrma53@gmail.com");
      setCopiedEmail(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      toast.error("Failed to copy email");
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${inquiryType}] Inquiry${name ? ` from ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `${message || "Hi Vishal, I'd love to discuss an opportunity with you."}\n\n---\nFrom: ${name || "Visitor"}${senderEmail ? ` (${senderEmail})` : ""}`
    );
    window.location.href = `mailto:visrma53@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email client...");
  };

  const handleCopyDraft = async () => {
    const draft = `To: visrma53@gmail.com\nSubject: [${inquiryType}] Inquiry${name ? ` from ${name}` : ""}\n\n${message || "Hi Vishal, I'd love to discuss an opportunity with you."}${senderEmail ? `\n\nReply to: ${senderEmail}` : ""}`;
    try {
      await navigator.clipboard.writeText(draft);
      toast.success("Inquiry draft copied to clipboard!");
    } catch {
      toast.error("Failed to copy inquiry draft");
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative overflow-hidden">
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT COLUMN: STUDIO CONTACT INFO */}
        <BlurFade inView delay={0.08} className="lg:col-span-5 flex">
          <div className="relative w-full overflow-hidden rounded-3xl border border-border bg-card/80 backdrop-blur-xl p-7 sm:p-9 flex flex-col justify-between gap-8">
            <DotPattern
              width={20}
              height={20}
              cr={1}
              className="text-primary/20 [mask-image:radial-gradient(360px_circle_at_top_right,white,transparent)]"
            />
            <Meteors number={8} className="bg-emerald-400/60" />

            <div className="relative z-10 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                06 / Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Let&apos;s build something dependable.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Open to full-time PERN / Next.js engineering roles, backend architecture consulting, and high-impact product builds worldwide.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <Badge
                  variant="outline"
                  className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs"
                >
                  Available for Hire
                </Badge>
                <Badge variant="secondary" className="font-mono text-xs">
                  <MapPin className="w-3 h-3 mr-1" />
                  Surat, India (IST)
                </Badge>
              </div>
            </div>

            <div className="relative z-10 space-y-3">
              {/* DIRECT EMAIL BOX */}
              <div className="rounded-2xl border border-border bg-background/85 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-muted-foreground uppercase">
                      Direct Email
                    </p>
                    <a
                      href="mailto:visrma53@gmail.com"
                      className="text-sm font-mono font-semibold text-foreground hover:text-primary transition-colors truncate block"
                    >
                      visrma53@gmail.com
                    </a>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="rounded-lg shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              </div>

              {/* SOCIAL LINKS */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://www.linkedin.com/in/vishal-sharma-6639a322a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-border bg-background/85 p-4 flex items-center justify-between hover:border-primary/60 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>

                <a
                  href="https://github.com/V4Ual"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-border bg-background/85 p-4 flex items-center justify-between hover:border-primary/60 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* RIGHT COLUMN: INTERACTIVE INQUIRY COMPOSER */}
        <BlurFade inView delay={0.14} className="lg:col-span-7 flex">
          <form
            onSubmit={handleComposeMail}
            className="relative w-full overflow-hidden rounded-3xl border border-border bg-card/80 backdrop-blur-xl p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-xl"
          >
            <BorderBeam
              size={220}
              duration={10}
              borderWidth={1.3}
              colorFrom="#10b981"
              colorTo="#f59e0b"
            />

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                Quick Inquiry Composer
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Draft a message to launch directly in your mail app or copy to clipboard.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="text-xs font-mono uppercase text-muted-foreground">
                  Your Name
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background/80 border-border h-10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-xs font-mono uppercase text-muted-foreground">
                  Your Email
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="alex@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="bg-background/80 border-border h-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="contact-inquiry-type"
                className="text-xs font-mono uppercase text-muted-foreground"
              >
                Inquiry Type
              </Label>
              <Select value={inquiryType} onValueChange={setInquiryType}>
                <SelectTrigger
                  id="contact-inquiry-type"
                  aria-label="Inquiry Type"
                  className="w-full bg-background/80 border-border h-10 cursor-pointer"
                >
                  <SelectValue placeholder="Select inquiry type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-Time Role">Full-Time Engineering Role</SelectItem>
                  <SelectItem value="Contract / Freelance">Contract / Freelance Project</SelectItem>
                  <SelectItem value="Backend / Postgres Architecture">Backend &amp; PostgreSQL Architecture</SelectItem>
                  <SelectItem value="General Collaboration">General Collaboration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message" className="text-xs font-mono uppercase text-muted-foreground">
                Project or Role Details
              </Label>
              <Textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about your stack, timeline, or engineering role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-background/80 border-border resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCopyDraft}
                className="rounded-xl cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Draft</span>
              </Button>

              <ShimmerButton
                type="submit"
                shimmerColor="#6ee7b7"
                borderRadius="12px"
                background="linear-gradient(135deg, #059669, #0d9488)"
                className="px-6 py-3 text-sm font-bold shadow-lg shadow-emerald-500/20"
              >
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>Open in Email Client</span>
                </span>
              </ShimmerButton>
            </div>
          </form>
        </BlurFade>
      </div>
    </section>
  );
}
