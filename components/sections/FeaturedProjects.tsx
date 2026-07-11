"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const featured = projects.filter((p) => p.featured);

export function FeaturedProjects() {
  return (
    <section className="section-padding editorial-spacing">
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <div>
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
              Selected Work
            </p>
            <h2 className="font-serif text-display-md text-charcoal-900">
              Projects that
              <br />
              <em className="italic">linger</em> in memory.
            </h2>
          </div>
          <Link
            href="/projects"
            className="group flex items-center gap-2 text-charcoal-700 hover:text-terracotta-700 transition-colors text-body-sm"
          >
            View all projects
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </ScrollReveal>

      {/* Asymmetric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        {/* First project — large, spans 7 columns */}
        <ScrollReveal className="md:col-span-7" delay={0}>
          <ProjectCard project={featured[0]} size="large" />
        </ScrollReveal>

        {/* Second project — medium, spans 5 columns, offset down */}
        <ScrollReveal
          className="md:col-span-5 md:mt-24"
          delay={0.15}
          direction="right"
        >
          <ProjectCard project={featured[1]} size="medium" />
        </ScrollReveal>

        {/* Third project — medium, spans 5 columns */}
        <ScrollReveal
          className="md:col-span-5 md:-mt-16"
          delay={0.1}
          direction="left"
        >
          <ProjectCard project={featured[2]} size="medium" />
        </ScrollReveal>

        {/* Fourth project — large, spans 7 columns, offset */}
        <ScrollReveal className="md:col-span-7 md:mt-8" delay={0.2}>
          <ProjectCard project={featured[3]} size="large" />
        </ScrollReveal>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  size,
}: {
  project: (typeof featured)[0];
  size: "large" | "medium";
}) {
  const aspectRatio = size === "large" ? "aspect-[4/5]" : "aspect-[3/4]";

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className={`relative ${aspectRatio} overflow-hidden mb-5`}>
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes={size === "large" ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 40vw"}
        />
        <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/10 transition-colors duration-500" />

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="bg-cream-50/90 backdrop-blur-sm px-6 py-3 flex items-center gap-2">
            <span className="text-caption uppercase tracking-widest text-charcoal-900">
              View Project
            </span>
            <ArrowUpRight className="w-4 h-4 text-charcoal-900" />
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl md:text-2xl text-charcoal-900 mb-1 group-hover:text-terracotta-700 transition-colors">
            {project.title}
          </h3>
          <p className="text-body-sm text-charcoal-500">
            {project.location} — {project.category}
          </p>
        </div>
        <span className="text-caption text-charcoal-400 mt-1">
          {project.year}
        </span>
      </div>
    </Link>
  );
}
