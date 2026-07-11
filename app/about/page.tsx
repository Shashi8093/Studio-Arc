"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Globe, Users, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We begin with deep listening. Through interviews, site visits (virtual or physical), and mood-boarding sessions, we uncover how you live, what you value, and where you've been. This phase is about understanding, not designing.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Concepts emerge from the discovery. We present spatial layouts, material palettes, and furniture selections — always with your story at the center. Revisions are part of the process. We refine until it feels inevitable.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "From procurement to installation, we manage every detail. For international clients, we coordinate shipping, customs, and local contractors. The result: a space that feels finished the moment you walk in.",
  },
];

const awards = [
  { name: "Dezeen Awards", year: "2024", category: "Residential Interior" },
  { name: "A&D Awards", year: "2023", category: "Hospitality Design" },
  { name: "Interior Design Magazine", year: "2023", category: "Best of Year" },
  { name: "World Architecture Festival", year: "2022", category: "Interior" },
];

const timeline = [
  { year: "2012", event: "Studio founded in Dubai Design District" },
  { year: "2014", event: "First international project — London townhouse" },
  { year: "2016", event: "Expanded to hospitality design" },
  { year: "2018", event: "Opened remote consultation service" },
  { year: "2020", event: "Completed 50th project across 10 countries" },
  { year: "2022", event: "Won first Dezeen Award" },
  { year: "2024", event: "Team of 12, projects in 14 countries" },
];

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40">
      {/* Hero */}
      <section className="editorial-spacing pb-20 md:pb-30">
        <ScrollReveal>
          <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
            The Studio
          </p>
          <h1 className="font-serif text-display-lg text-charcoal-900 mb-8 max-w-4xl">
            Design rooted in
            <br />
            <em className="italic">place</em>, guided by
            <br />
            <em className="italic">people</em>.
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <ScrollReveal className="lg:col-span-5" direction="left">
            <div className="relative aspect-[3/4] lg:-ml-16 xl:-ml-24">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=1000&fit=crop&q=80"
                alt="Studio Arc founder portrait in a designed interior space"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </ScrollReveal>

          <div className="lg:col-span-6 lg:col-start-7 pt-8">
            <ScrollReveal delay={0.1}>
              <p className="text-body-lg text-charcoal-700 leading-relaxed mb-6">
                Studio Arc was founded in 2012 with a simple belief: that the best
                interiors are the ones that feel inevitable — as if they were always
                meant to be. We don&rsquo;t chase trends. We chase truth: the truth
                of how a space is used, who will live in it, and what story it should
                tell.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-charcoal-700 leading-relaxed mb-6">
                Led by founder and creative director Sarah Mitchell, our team of
                twelve brings together architects, interior designers, and
                stylists from across the globe. We speak the language of
                materials — plaster, stone, timber, linen — and the language of
                the cultures we work within.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-body-lg text-charcoal-700 leading-relaxed mb-10">
                From a villa in the hills of Dubai to a boutique hotel in
                Marrakech, from a penthouse overlooking Central Park to a
                beachfront retreat in Tulum — every project is an opportunity to
                create something that feels both timeless and deeply personal.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <Award className="w-5 h-5 text-terracotta-600 mb-3" />
                  <p className="font-serif text-3xl text-charcoal-900 mb-1">12+</p>
                  <p className="text-caption text-charcoal-500 uppercase tracking-wider">
                    Years of Practice
                  </p>
                </div>
                <div>
                  <Globe className="w-5 h-5 text-terracotta-600 mb-3" />
                  <p className="font-serif text-3xl text-charcoal-900 mb-1">14</p>
                  <p className="text-caption text-charcoal-500 uppercase tracking-wider">
                    Countries
                  </p>
                </div>
                <div>
                  <Users className="w-5 h-5 text-terracotta-600 mb-3" />
                  <p className="font-serif text-3xl text-charcoal-900 mb-1">80+</p>
                  <p className="text-caption text-charcoal-500 uppercase tracking-wider">
                    Projects Completed
                  </p>
                </div>
                <div>
                  <Clock className="w-5 h-5 text-terracotta-600 mb-3" />
                  <p className="font-serif text-3xl text-charcoal-900 mb-1">100%</p>
                  <p className="text-caption text-charcoal-500 uppercase tracking-wider">
                    Remote Capable
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-plaster-100 editorial-spacing">
        <ScrollReveal>
          <div className="mb-16 md:mb-24">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
              Our Process
            </p>
            <h2 className="font-serif text-display-md text-charcoal-900 max-w-2xl">
              How we work — from first conversation to final reveal.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {processSteps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 0.15}>
              <div className="border-t-2 border-charcoal-900 pt-8">
                <span className="font-serif text-5xl text-plaster-300 mb-6 block">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl text-charcoal-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-body-sm text-charcoal-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Remote Process */}
      <section className="section-padding editorial-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
              Working Remotely
            </p>
            <h2 className="font-serif text-display-md text-charcoal-900 mb-8">
              Distance is no barrier to great design.
            </h2>
            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-6">
              Over half our projects are completed without us ever setting foot in
              the country. Through video consultations, 3D visualizations, detailed
              specification documents, and trusted local partnerships, we deliver
              the same level of care and precision as we would in person.
            </p>
            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-8">
              We&rsquo;ve designed homes in New York from Dubai, hotels in Barbados
              from London, and villas in Greece from Singapore. The process is
              seamless — and the results speak for themselves.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-charcoal-900 hover:text-terracotta-700 transition-colors text-body-sm link-underline"
            >
              Start a remote project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-6 lg:col-start-7" delay={0.2}>
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=1000&fit=crop&q=80"
                alt="Designer working on material samples and plans"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-charcoal-950 text-cream-100 editorial-spacing">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-400 mb-4">
              Recognition
            </p>
            <h2 className="font-serif text-display-md text-cream-50">
              Awards & Press
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {awards.map((award, index) => (
            <ScrollReveal key={award.name + award.year} delay={index * 0.1}>
              <div className="border-t border-cream-800 py-8 flex items-center justify-between group">
                <div>
                  <p className="font-serif text-xl text-cream-100 group-hover:text-terracotta-300 transition-colors">
                    {award.name}
                  </p>
                  <p className="text-body-sm text-cream-500 mt-1">
                    {award.category}
                  </p>
                </div>
                <span className="text-caption text-cream-600">{award.year}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 pt-8 border-t border-cream-800">
            <p className="text-body-sm text-cream-500 mb-4">
              Featured in
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {[
                "Architectural Digest",
                "Elle Decor",
                "Dezeen",
                "Wallpaper*",
                "Monocle",
                "Kinfolk",
                "Cereal Magazine",
              ].map((pub) => (
                <span key={pub} className="font-serif text-lg text-cream-300">
                  {pub}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Timeline */}
      <section className="section-padding editorial-spacing">
        <ScrollReveal>
          <div className="mb-16 md:mb-24">
            <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
              Our Journey
            </p>
            <h2 className="font-serif text-display-md text-charcoal-900">
              A decade of design.
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl">
          {timeline.map((item, index) => (
            <ScrollReveal key={item.year} delay={index * 0.08}>
              <div className="flex gap-8 md:gap-16 py-6 border-b border-plaster-200">
                <span className="font-serif text-xl text-terracotta-600 w-16 shrink-0">
                  {item.year}
                </span>
                <p className="text-body-lg text-charcoal-700">{item.event}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
