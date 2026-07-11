"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Footer() {
  return (
    <footer className="bg-charcoal-950 text-cream-100">
      <div className="editorial-spacing py-20 md:py-30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <ScrollReveal className="md:col-span-5">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl md:text-4xl tracking-tight">
                STUDIO ARC
              </span>
            </Link>
            <p className="text-cream-400 text-body-sm max-w-sm leading-relaxed">
              An interior design studio crafting spaces of quiet luxury
              across the Middle East, Europe, and the Americas. Based in
              Dubai, working worldwide.
            </p>
          </ScrollReveal>

          {/* Navigation */}
          <ScrollReveal className="md:col-span-2 md:col-start-7" delay={0.1}>
            <h4 className="text-caption uppercase tracking-widest text-cream-500 mb-6">
              Navigate
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { href: "/projects", label: "Projects" },
                { href: "/about", label: "Studio" },
                { href: "/services", label: "Services" },
                { href: "/journal", label: "Journal" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream-300 hover:text-cream-100 transition-colors text-body-sm link-underline w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal className="md:col-span-3" delay={0.2}>
            <h4 className="text-caption uppercase tracking-widest text-cream-500 mb-6">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-3 text-body-sm text-cream-300">
              <a
                href="mailto:hello@studioarc.design"
                className="hover:text-cream-100 transition-colors link-underline w-fit"
              >
                hello@studioarc.design
              </a>
              <a
                href="tel:+971501234567"
                className="hover:text-cream-100 transition-colors link-underline w-fit"
              >
                +971 50 123 4567
              </a>
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream-100 transition-colors link-underline w-fit"
              >
                WhatsApp
              </a>
              <p className="mt-2 text-cream-500">
                Dubai Design District
                <br />
                Dubai, United Arab Emirates
              </p>
            </div>
          </ScrollReveal>

          {/* Social */}
          <ScrollReveal className="md:col-span-2" delay={0.3}>
            <h4 className="text-caption uppercase tracking-widest text-cream-500 mb-6">
              Follow
            </h4>
            <div className="flex flex-col gap-3 text-body-sm">
              {[
                { href: "https://instagram.com/studioarc", label: "Instagram" },
                { href: "https://pinterest.com/studioarc", label: "Pinterest" },
                { href: "https://linkedin.com/company/studioarc", label: "LinkedIn" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream-300 hover:text-cream-100 transition-colors link-underline w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-charcoal-800">
        <div className="editorial-spacing py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-caption text-cream-600">
            &copy; {new Date().getFullYear()} Studio Arc. All rights reserved.
          </p>
          <div className="flex gap-6 text-caption text-cream-600">
            <Link
              href="/privacy"
              className="hover:text-cream-400 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-cream-400 transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
