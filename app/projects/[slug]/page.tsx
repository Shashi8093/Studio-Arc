"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Maximize, Ruler } from "lucide-react";
import { projects } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projects.find((p) => p.slug === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!project) {
    return (
      <div className="pt-40 pb-20 editorial-spacing text-center">
        <h1 className="font-serif text-display-md text-charcoal-900 mb-4">
          Project not found
        </h1>
        <Link
          href="/projects"
          className="text-terracotta-700 hover:text-terracotta-800 link-underline"
        >
          Back to projects
        </Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      {/* Hero Image */}
      <section className="relative h-[70vh] md:h-[85vh] w-full">
        <Image
          src={project.heroImage}
          alt={`${project.title} — ${project.location}`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal-950/30" />

        {/* Back link */}
        <div className="absolute top-28 md:top-32 left-0 right-0 editorial-spacing z-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-cream-100 hover:text-cream-300 transition-colors text-body-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            All Projects
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 editorial-spacing pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-caption uppercase tracking-[0.15em] text-cream-300 mb-4">
              {project.category}
            </p>
            <h1 className="font-serif text-display-lg md:text-display-xl text-cream-50">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-12 md:py-16 border-b border-plaster-200 editorial-spacing">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 text-charcoal-400 mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-caption uppercase tracking-wider">Location</span>
              </div>
              <p className="font-serif text-lg text-charcoal-900">{project.location}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-charcoal-400 mb-2">
                <Calendar className="w-4 h-4" />
                <span className="text-caption uppercase tracking-wider">Year</span>
              </div>
              <p className="font-serif text-lg text-charcoal-900">{project.year}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-charcoal-400 mb-2">
                <Ruler className="w-4 h-4" />
                <span className="text-caption uppercase tracking-wider">Size</span>
              </div>
              <p className="font-serif text-lg text-charcoal-900">{project.size}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-charcoal-400 mb-2">
                <Maximize className="w-4 h-4" />
                <span className="text-caption uppercase tracking-wider">Scope</span>
              </div>
              <p className="font-serif text-lg text-charcoal-900">{project.scope}</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Description */}
      <section className="section-padding editorial-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-7">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-6">
              About the Project
            </p>
            <p className="text-body-lg text-charcoal-700 leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <div className="bg-plaster-100 p-8 md:p-10">
              <p className="text-caption uppercase tracking-wider text-charcoal-500 mb-4">
                Interested in a similar project?
              </p>
              <p className="text-body-sm text-charcoal-600 mb-6">
                We&rsquo;d love to discuss how we can bring your vision to life,
                wherever you are in the world.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-charcoal-900 hover:text-terracotta-700 transition-colors text-body-sm link-underline"
              >
                Start a conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="pb-20 md:pb-30 editorial-spacing">
        <ScrollReveal>
          <p className="text-caption uppercase tracking-[0.15em] text-charcoal-400 mb-10">
            Gallery
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {project.images.map((image, index) => (
            <ScrollReveal
              key={index}
              delay={index * 0.1}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <button
                onClick={() => openLightbox(index)}
                className="relative w-full aspect-[16/10] overflow-hidden group block"
                data-cursor-hover
              >
                <Image
                  src={image}
                  alt={`${project.title} — view ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                />
                <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/20 transition-colors duration-500" />
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-cream-50/90 backdrop-blur-sm p-2">
                    <Maximize className="w-4 h-4 text-charcoal-900" />
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Next/Prev Navigation */}
      <section className="border-t border-plaster-200">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group py-12 md:py-16 px-6 md:px-16 border-b md:border-b-0 md:border-r border-plaster-200 hover:bg-plaster-50 transition-colors"
          >
            <div className="flex items-center gap-3 text-charcoal-400 mb-4">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-caption uppercase tracking-wider">Previous</span>
            </div>
            <p className="font-serif text-xl md:text-2xl text-charcoal-900 group-hover:text-terracotta-700 transition-colors">
              {prevProject.title}
            </p>
            <p className="text-body-sm text-charcoal-500 mt-1">
              {prevProject.location}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group py-12 md:py-16 px-6 md:px-16 hover:bg-plaster-50 transition-colors text-right"
          >
            <div className="flex items-center justify-end gap-3 text-charcoal-400 mb-4">
              <span className="text-caption uppercase tracking-wider">Next</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="font-serif text-xl md:text-2xl text-charcoal-900 group-hover:text-terracotta-700 transition-colors">
              {nextProject.title}
            </p>
            <p className="text-body-sm text-charcoal-500 mt-1">
              {nextProject.location}
            </p>
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      <ImageLightbox
        images={project.images}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
