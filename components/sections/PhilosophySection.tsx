"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="section-padding editorial-spacing overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Image — offset to the left, breaks container */}
        <ScrollReveal
          className="lg:col-span-5 lg:col-start-1 relative"
          direction="left"
        >
          <div className="relative aspect-[3/4] lg:-ml-16 xl:-ml-24">
            <motion.div style={{ y: imageY }} className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=1000&fit=crop&q=80"
                alt="Minimalist interior detail with natural materials"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </motion.div>
          </div>
        </ScrollReveal>

        {/* Text — right aligned, editorial */}
        <div className="lg:col-span-6 lg:col-start-7">
          <ScrollReveal delay={0.1}>
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-8">
              Studio Philosophy
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <blockquote className="font-serif text-display-md text-charcoal-900 leading-tight mb-10">
              &ldquo;We don&rsquo;t design rooms.
              <br />
              We design the <em className="italic">feeling</em>
              <br />
              of coming home.&rdquo;
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-body-lg text-charcoal-600 leading-relaxed mb-6 max-w-lg">
              Every project begins with a conversation — about how you live, what
              you collect, where you&rsquo;ve been. We believe the best interiors
              are slow, considered, and deeply personal. Materials that age
              beautifully. Light that shifts with the day. Spaces that feel
              collected, not decorated.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <p className="text-body-lg text-charcoal-600 leading-relaxed mb-10 max-w-lg">
              Based in Dubai, we work with clients across the UAE, UK, Europe, and
              the Americas — designing remotely with the same care we bring to
              projects we can walk through.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <div className="flex items-center gap-8">
              <div>
                <span className="font-serif text-4xl text-charcoal-900">12+</span>
                <p className="text-caption text-charcoal-500 mt-1 uppercase tracking-wider">
                  Years of Practice
                </p>
              </div>
              <div className="w-px h-12 bg-charcoal-200" />
              <div>
                <span className="font-serif text-4xl text-charcoal-900">80+</span>
                <p className="text-caption text-charcoal-500 mt-1 uppercase tracking-wider">
                  Projects Completed
                </p>
              </div>
              <div className="w-px h-12 bg-charcoal-200" />
              <div>
                <span className="font-serif text-4xl text-charcoal-900">14</span>
                <p className="text-caption text-charcoal-500 mt-1 uppercase tracking-wider">
                  Countries
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
