"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type Category = "all" | "residential" | "commercial" | "hospitality";

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "hospitality", label: "Hospitality" },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-30 editorial-spacing">
      {/* Header */}
      <ScrollReveal>
        <div className="mb-16 md:mb-24">
          <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
            Portfolio
          </p>
          <h1 className="font-serif text-display-lg text-charcoal-900 mb-6">
            Every space tells
            <br />
            a <em className="italic">story</em>.
          </h1>
          <p className="text-body-lg text-charcoal-600 max-w-xl leading-relaxed">
            A selection of residential, commercial, and hospitality projects
            across the Middle East, Europe, and the Americas.
          </p>
        </div>
      </ScrollReveal>

      {/* Filter */}
      <ScrollReveal delay={0.1}>
        <div className="flex flex-wrap gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2.5 text-body-sm transition-all duration-300 ${
                activeCategory === cat.value
                  ? "bg-charcoal-900 text-cream-50"
                  : "bg-plaster-100 text-charcoal-600 hover:bg-plaster-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Masonry Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => {
            // Varied sizes for masonry feel
            const isLarge = index % 3 === 0;
            const colSpan = isLarge
              ? "md:col-span-7"
              : index % 3 === 1
              ? "md:col-span-5"
              : "md:col-span-5";
            const aspect = isLarge ? "aspect-[4/5]" : "aspect-[3/4]";
            const offset = index % 4 === 1 ? "md:mt-16" : "";

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpan} ${offset}`}
              >
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className={`relative ${aspect} overflow-hidden mb-5`}>
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes={isLarge ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 40vw"}
                    />
                    <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/10 transition-colors duration-500" />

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
                        {project.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-caption text-charcoal-400 uppercase tracking-wider">
                        {project.category}
                      </span>
                      <p className="text-caption text-charcoal-400 mt-1">
                        {project.year}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
