"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-charcoal-950 text-cream-100 editorial-spacing overflow-hidden">
      <ScrollReveal>
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-10 h-10 text-terracotta-400 mx-auto mb-10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="font-serif text-display-md md:text-display-lg leading-tight mb-12">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>

              <div className="flex flex-col items-center gap-2">
                <p className="text-body-lg text-cream-200">
                  {testimonials[current].name}
                </p>
                <p className="text-body-sm text-cream-500">
                  {testimonials[current].role} — {testimonials[current].location}
                </p>
                <p className="text-caption text-terracotta-400 uppercase tracking-wider mt-2">
                  {testimonials[current].project}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prev}
              className="p-3 border border-cream-700 hover:border-cream-500 hover:bg-cream-500/10 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? "bg-terracotta-400 w-6"
                      : "bg-cream-700 hover:bg-cream-500"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 border border-cream-700 hover:border-cream-500 hover:bg-cream-500/10 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
