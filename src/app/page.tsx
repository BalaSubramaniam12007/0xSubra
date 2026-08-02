/**
 * Home Page — root route (/).
 *
 * Redesigned to match the Obsidian Blueprint / home_sketch_based_portfolio reference:
 * 1. Hero Activity Section  — dark SVG world-map dot matrix with animated pulsing dots
 * 2. Pinned Projects        — list of highlighted engineering projects
 * 3. Latest Writing         — list of recent articles/posts
 *
 * Server Component — no client-side interactivity here.
 * The ActivityMap SVG animation is purely CSS-driven (no JS).
 */
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/shared/section-label";
import { ActivityMap } from "@/components/home/activity-map";
import { PinnedProjects } from "@/components/home/pinned-projects";
import { LatestWriting } from "@/components/home/latest-writing";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <Container size="default" className="py-16 space-y-20">
      {/* ── Hero Activity Section ─────────────────────────────────────── */}
      <section aria-labelledby="hero-heading">
        {/* Screen-reader only hero heading */}
        <h1 id="hero-heading" className="sr-only">
          {siteConfig.author.name} — Engineering
        </h1>
        <ActivityMap />
      </section>

      {/* ── Pinned Projects ───────────────────────────────────────────── */}
      <section aria-labelledby="pinned-projects-heading">
        <SectionLabel id="pinned-projects-heading">
          Pinned Projects
        </SectionLabel>
        <PinnedProjects />
      </section>

      {/* ── Latest Writing ────────────────────────────────────────────── */}
      <section aria-labelledby="latest-writing-heading">
        <SectionLabel id="latest-writing-heading">
          Latest Writing
        </SectionLabel>
        <LatestWriting />
      </section>
    </Container>
  );
}
