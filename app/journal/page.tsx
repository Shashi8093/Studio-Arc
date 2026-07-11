import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { journalEntries } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Journal",
  description:
    "Insights, inspiration, and behind-the-scenes stories from Studio Arc.",
};

export default function JournalPage() {
  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-30 editorial-spacing">
      <ScrollReveal>
        <div className="mb-16 md:mb-24">
          <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
            Journal
          </p>
          <h1 className="font-serif text-display-lg text-charcoal-900 mb-6">
            Thoughts on design,
            <br />
            <em className="italic">materials</em>, and place.
          </h1>
          <p className="text-body-lg text-charcoal-600 max-w-xl leading-relaxed">
            Insights, inspiration, and behind-the-scenes stories from our
            studio and the spaces we create.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <Link href={`/journal/${journalEntries[0].slug}`} className="group block mb-16 md:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden">
              <Image
                src={journalEntries[0].image}
                alt={journalEntries[0].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
            <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-caption uppercase tracking-wider text-terracotta-600">
                  {journalEntries[0].category}
                </span>
                <span className="text-caption text-charcoal-400">
                  {formatDate(journalEntries[0].date)}
                </span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl text-charcoal-900 mb-4 group-hover:text-terracotta-700 transition-colors">
                {journalEntries[0].title}
              </h2>
              <p className="text-body-sm text-charcoal-600 leading-relaxed mb-6">
                {journalEntries[0].excerpt}
              </p>
              <div className="flex items-center gap-2 text-charcoal-500">
                <Clock className="w-4 h-4" />
                <span className="text-caption">{journalEntries[0].readTime}</span>
              </div>
            </div>
          </div>
        </Link>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {journalEntries.slice(1).map((entry, index) => (
          <ScrollReveal key={entry.id} delay={index * 0.1}>
            <Link href={`/journal/${entry.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden mb-6">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-caption uppercase tracking-wider text-terracotta-600">
                  {entry.category}
                </span>
                <span className="text-caption text-charcoal-400">
                  {formatDate(entry.date)}
                </span>
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-charcoal-900 mb-3 group-hover:text-terracotta-700 transition-colors">
                {entry.title}
              </h3>
              <p className="text-body-sm text-charcoal-600 leading-relaxed mb-4">
                {entry.excerpt}
              </p>
              <div className="flex items-center gap-2 text-charcoal-500">
                <Clock className="w-4 h-4" />
                <span className="text-caption">{entry.readTime}</span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
