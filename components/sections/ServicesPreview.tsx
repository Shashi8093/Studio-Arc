"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ServicesPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-plaster-100 editorial-spacing">
      <ScrollReveal>
        <div className="mb-16 md:mb-24">
          <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
            What We Do
          </p>
          <h2 className="font-serif text-display-md text-charcoal-900 max-w-2xl">
            Design services for every
            <br />
            stage of your journey.
          </h2>
        </div>
      </ScrollReveal>

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Service List */}
        <div className="lg:col-span-5">
          <div className="flex flex-col">
            {services.slice(0, 4).map((service, index) => (
              <motion.button
                key={service.id}
                onClick={() => setActiveIndex(index)}
                className={`text-left py-6 border-b border-plaster-300 transition-colors duration-300 group ${
                  activeIndex === index
                    ? "text-charcoal-900"
                    : "text-charcoal-400 hover:text-charcoal-700"
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl md:text-3xl">
                    {service.title}
                  </span>
                  <motion.div
                    animate={{
                      x: activeIndex === index ? 0 : -10,
                      opacity: activeIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="mt-10"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-3 text-charcoal-700 hover:text-terracotta-700 transition-colors group"
            >
              <span className="text-body-sm">Explore all services & pricing</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Active Service Detail */}
        <div className="lg:col-span-6 lg:col-start-7">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-cream-50 p-8 md:p-12"
          >
            <p className="text-caption uppercase tracking-widest text-charcoal-400 mb-6">
              {services[activeIndex].timeline}
            </p>
            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-8">
              {services[activeIndex].description}
            </p>
            <ul className="space-y-3 mb-10">
              {services[activeIndex].features.slice(0, 4).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-body-sm text-charcoal-600"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta-400 mt-2 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between pt-6 border-t border-plaster-300">
              <div>
                <p className="text-caption text-charcoal-400 uppercase tracking-wider mb-1">
                  Starting from
                </p>
                <p className="font-serif text-2xl text-charcoal-900">
                  {services[activeIndex].startingPrice}
                </p>
              </div>
              <Link
                href="/services"
                className="text-body-sm text-terracotta-700 hover:text-terracotta-800 transition-colors link-underline"
              >
                Learn more
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
