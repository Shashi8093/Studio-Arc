"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight, Globe, Video, Package, Palette } from "lucide-react";
import { services } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Link from "next/link";

const remoteFeatures = [
  {
    icon: Video,
    title: "Virtual Consultations",
    description:
      "Detailed video calls with screen sharing, where we walk through your space, review plans, and make decisions together in real time.",
  },
  {
    icon: Globe,
    title: "Global Vendor Network",
    description:
      "Access to our curated network of artisans, manufacturers, and suppliers across 20+ countries — ensuring quality and authenticity wherever you are.",
  },
  {
    icon: Package,
    title: "White-Glove Shipping",
    description:
      "We handle customs, freight, and white-glove delivery. Every piece arrives insured, inspected, and ready for placement.",
  },
  {
    icon: Palette,
    title: "3D Visualization",
    description:
      "Photorealistic renders and walkthroughs so you can experience your space before a single item is ordered. No surprises, only delight.",
  },
];

export default function ServicesPage() {
  const [openService, setOpenService] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setOpenService(openService === id ? null : id);
  };

  return (
    <div className="pt-32 md:pt-40">
      {/* Header */}
      <section className="editorial-spacing pb-20 md:pb-30">
        <ScrollReveal>
          <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
            Services
          </p>
          <h1 className="font-serif text-display-lg text-charcoal-900 mb-8 max-w-3xl">
            Design services crafted
            <br />
            for <em className="italic">how you live</em>.
          </h1>
          <p className="text-body-lg text-charcoal-600 max-w-2xl leading-relaxed">
            From full-scale residential transformations to remote styling
            consultations, we offer a range of services designed to meet you
            wherever you are in your design journey.
          </p>
        </ScrollReveal>
      </section>

      {/* Services Accordion */}
      <section className="section-padding bg-plaster-100 editorial-spacing">
        <ScrollReveal>
          <p className="text-caption uppercase tracking-[0.15em] text-charcoal-400 mb-12">
            Our Services
          </p>
        </ScrollReveal>

        <div className="space-y-0">
          {services.map((service, index) => (
            <ScrollReveal key={service.id} delay={index * 0.08}>
              <div className="border-t border-plaster-300">
                <button
                  onClick={() => toggleService(service.id)}
                  className="w-full py-8 md:py-10 flex items-start justify-between gap-6 text-left group"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-6 mb-2">
                      <span className="font-serif text-4xl md:text-5xl text-plaster-400 group-hover:text-terracotta-400 transition-colors">
                        0{index + 1}
                      </span>
                      <h3 className="font-serif text-2xl md:text-3xl text-charcoal-900 group-hover:text-terracotta-700 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-2">
                    {openService === service.id ? (
                      <Minus className="w-6 h-6 text-charcoal-400" />
                    ) : (
                      <Plus className="w-6 h-6 text-charcoal-400" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {openService === service.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 md:pb-12 pl-0 md:pl-20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                          <div>
                            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-8">
                              {service.description}
                            </p>
                            <ul className="space-y-3">
                              {service.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-3 text-body-sm text-charcoal-600"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta-400 mt-2 shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-cream-50 p-8 md:p-10 h-fit">
                            <div className="grid grid-cols-2 gap-8 mb-8">
                              <div>
                                <p className="text-caption text-charcoal-400 uppercase tracking-wider mb-2">
                                  Starting from
                                </p>
                                <p className="font-serif text-3xl text-charcoal-900">
                                  {service.startingPrice}
                                </p>
                              </div>
                              <div>
                                <p className="text-caption text-charcoal-400 uppercase tracking-wider mb-2">
                                  Timeline
                                </p>
                                <p className="font-serif text-3xl text-charcoal-900">
                                  {service.timeline}
                                </p>
                              </div>
                            </div>
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-2 bg-charcoal-900 text-cream-50 px-6 py-3 text-body-sm hover:bg-charcoal-800 transition-colors group"
                            >
                              Inquire about this service
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Remote Clients Section */}
      <section className="section-padding editorial-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
              For International Clients
            </p>
            <h2 className="font-serif text-display-md text-charcoal-900 mb-8">
              Designing across borders,
              <br />
              without missing a beat.
            </h2>
            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-6">
              Over 60% of our clients are based outside the UAE. We&rsquo;ve
              perfected a remote design process that feels as personal and
              precise as working side by side. From New York to Singapore,
              London to Tulum — distance has never been a barrier to
              extraordinary design.
            </p>
            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-10">
              Our process is built on trust, technology, and taste. We use
              video consultations, 3D renders, detailed specification
              documents, and our global network of artisans and contractors
              to deliver projects that feel local, no matter where you are.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-charcoal-900 hover:text-terracotta-700 transition-colors text-body-sm link-underline"
            >
              Start a remote project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {remoteFeatures.map((feature, index) => (
                <ScrollReveal key={feature.title} delay={index * 0.1}>
                  <div className="bg-plaster-100 p-8 h-full">
                    <feature.icon className="w-6 h-6 text-terracotta-600 mb-4" />
                    <h3 className="font-serif text-lg text-charcoal-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-body-sm text-charcoal-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="pb-20 md:pb-30 editorial-spacing">
        <ScrollReveal>
          <div className="bg-charcoal-950 text-cream-100 p-10 md:p-16">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-400 mb-6">
              Pricing
            </p>
            <h3 className="font-serif text-display-md text-cream-50 mb-6">
              Transparent, fair, and tailored to your scope.
            </h3>
            <p className="text-body-lg text-cream-300 leading-relaxed max-w-2xl mb-8">
              All pricing is quoted in USD for international clarity. We offer
              fixed-fee and hourly arrangements depending on project scope.
              Every proposal includes a detailed breakdown of design fees,
              procurement, and installation costs — no surprises.
            </p>
            <p className="text-body-sm text-cream-500">
              * Starting prices are indicative. Final quotes are provided after
              an initial consultation and scope assessment.
            </p>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
