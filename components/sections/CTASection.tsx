"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CTASection() {
  return (
    <section className="py-24 md:py-36 bg-terracotta-700 editorial-spacing">
      <ScrollReveal>
        <div className="max-w-3xl">
          <h2 className="font-serif text-display-md md:text-display-lg text-cream-50 mb-8">
            Ready to create something
            <br />
            <em className="italic">extraordinary</em>?
          </h2>
          <p className="text-body-lg text-cream-200 leading-relaxed mb-10 max-w-xl">
            Whether you&rsquo;re across the street or across the world, we&rsquo;d
            love to hear about your project. Every great space starts with a
            conversation.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-cream-50 text-charcoal-900 px-8 py-4 text-body-sm hover:bg-cream-100 transition-colors group"
            >
              Start a project
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 border border-cream-300/30 text-cream-100 px-8 py-4 text-body-sm hover:bg-cream-100/10 transition-colors"
            >
              Explore our work
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
