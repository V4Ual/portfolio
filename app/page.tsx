import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Blog } from "@/components/blog";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { GridPattern } from "@/components/ui/grid-pattern";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden bg-ambient-mesh">
      <GridPattern
        width={48}
        height={48}
        x={-1}
        y={-1}
        className="fixed inset-0 -z-10 h-full w-full stroke-border/40 [mask-image:radial-gradient(900px_circle_at_50%_15%,white,transparent)]"
      />
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
