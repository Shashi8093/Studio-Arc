"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { journalEntries } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { formatDate } from "@/lib/utils";

export default function JournalDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const entry = journalEntries.find((e) => e.slug === slug);

  if (!entry) {
    return (
      <div className="pt-40 pb-20 editorial-spacing text-center">
        <h1 className="font-serif text-display-md text-charcoal-900 mb-4">
          Article not found
        </h1>
        <Link
          href="/journal"
          className="text-terracotta-700 hover:text-terracotta-800 link-underline"
        >
          Back to journal
        </Link>
      </div>
    );
  }

  const currentIndex = journalEntries.findIndex((e) => e.slug === slug);
  const relatedEntries = journalEntries.filter((_, i) => i !== currentIndex).slice(0, 2);

  return (
    <article className="pt-32 md:pt-40 pb-20 md:pb-30">
      <div className="editorial-spacing mb-12">
        <ScrollReveal>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-charcoal-500 hover:text-charcoal-900 transition-colors text-body-sm mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Journal
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-caption uppercase tracking-wider text-terracotta-600">
              {entry.category}
            </span>
            <span className="text-caption text-charcoal-400">
              {formatDate(entry.date)}
            </span>
            <span className="text-caption text-charcoal-400 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {entry.readTime}
            </span>
          </div>

          <h1 className="font-serif text-display-md md:text-display-lg text-charcoal-900 mb-8 max-w-4xl">
            {entry.title}
          </h1>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <div className="relative w-full h-[50vh] md:h-[60vh] mb-16 md:mb-24">
          <Image
            src={entry.image}
            alt={entry.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
      </ScrollReveal>

      <div className="editorial-spacing">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <p className="text-body-lg text-charcoal-700 leading-relaxed mb-8">
              {entry.excerpt}
            </p>

            <div className="prose prose-lg max-w-none">
              <p className="text-charcoal-700 leading-relaxed mb-6">
                Every interior tells a story — not just about the people who live
                there, but about the time and place in which it was conceived. At
                Studio Arc, we believe that the most enduring spaces are those that
                resist the pressure to be finished quickly. They are spaces that
                evolve, that breathe, that hold the marks of the lives lived within
                them.
              </p>

              <p className="text-charcoal-700 leading-relaxed mb-6">
                Consider the villa we completed last year in the hills above Dubai.
                The client — a collector of contemporary Middle Eastern art —
                came to us with a brief that was refreshingly simple: &ldquo;I want
                a home that feels like it has always been here.&rdquo; Not new. Not
                trendy. Timeless.
              </p>

              <p className="text-charcoal-700 leading-relaxed mb-6">
                We spent six months on the design phase alone. Six months of
                sourcing materials, testing plaster samples in different lights,
                visiting quarries in Oman for the right stone. The result is a
                space that feels inevitable — as if the architecture and the
                landscape conspired to create it.
              </p>

              <p className="text-charcoal-700 leading-relaxed mb-6">
                This is what we mean by slow design. It is not about delay for
                delay&apos;s sake. It is about the patience to let the right
                materials find you, the right craftsmen emerge, and the right
                solution reveal itself. In a world obsessed with speed, we believe
                the ultimate luxury is time — time to think, time to feel, time to
                create something that will outlast the trends.
              </p>

              <p className="text-charcoal-700 leading-relaxed mb-6">
                The materials we choose are central to this philosophy. We favor
                natural materials that age with grace — limestone that develops a
                patina, brass that darkens, linen that softens. These are not
                flaws; they are the marks of a life well-lived. A kitchen counter
                with a small etch from a dinner party is more beautiful to us than
                one that remains pristine but unused.
              </p>

              <p className="text-charcoal-700 leading-relaxed">
                For our international clients, this philosophy translates into a
                process that is deeply collaborative and intentionally paced. We
                use video consultations, 3D renders, and detailed material
                samples sent by courier to bridge the distance. The result is a
                design process that feels intimate and personal, regardless of
                geography. Because great design, like great conversation, cannot
                be rushed.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {relatedEntries.length > 0 && (
        <section className="editorial-spacing mt-20 md:mt-30 pt-16 border-t border-plaster-200">
          <ScrollReveal>
            <p className="text-caption uppercase tracking-[0.15em] text-charcoal-400 mb-10">
              More from the Journal
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            {relatedEntries.map((related, index) => (
              <ScrollReveal key={related.id} delay={index * 0.1}>
                <Link href={`/journal/${related.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden mb-6">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-caption uppercase tracking-wider text-terracotta-600">
                      {related.category}
                    </span>
                    <span className="text-caption text-charcoal-400">
                      {formatDate(related.date)}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-charcoal-900 group-hover:text-terracotta-700 transition-colors">
                    {related.title}
                  </h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
