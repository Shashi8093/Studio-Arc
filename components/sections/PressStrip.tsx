"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const press = [
  "Architectural Digest",
  "Elle Decor",
  "Dezeen",
  "Wallpaper*",
  "Monocle",
  "Kinfolk",
  "Cereal Magazine",
];

export function PressStrip() {
  return (
    <section className="py-16 md:py-20 editorial-spacing">
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
          <p className="text-caption uppercase tracking-[0.15em] text-charcoal-400 shrink-0">
            As seen in
          </p>

          <div className="flex flex-wrap gap-x-10 gap-y-4 md:gap-x-14">
            {press.map((name, index) => (
              <motion.span
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="font-serif text-lg md:text-xl text-charcoal-400 hover:text-charcoal-700 transition-colors cursor-default"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
