"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const regions = [
  { name: "United Arab Emirates", code: "AE" },
  { name: "United Kingdom", code: "GB" },
  { name: "United States", code: "US" },
  { name: "Singapore", code: "SG" },
  { name: "Greece", code: "GR" },
  { name: "Morocco", code: "MA" },
  { name: "Mexico", code: "MX" },
  { name: "Barbados", code: "BB" },
];

export function ClientRegions() {
  return (
    <section className="py-16 md:py-20 border-t border-b border-plaster-200 editorial-spacing">
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
          <p className="text-caption uppercase tracking-[0.15em] text-charcoal-400 shrink-0">
            Trusted by clients across
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-3 md:gap-x-12">
            {regions.map((region, index) => (
              <motion.span
                key={region.code}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-body-sm text-charcoal-600"
              >
                {region.name}
              </motion.span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
