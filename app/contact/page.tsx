"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Phone, Mail, MessageCircle, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type FormStatus = "idle" | "submitting" | "success" | "error";

const budgetRanges = [
  "Under $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000+",
  "Not sure yet",
];

const projectTypes = [
  "Residential (Apartment / Villa)",
  "Commercial (Office / Retail)",
  "Hospitality (Hotel / Restaurant)",
  "Styling & Curation",
  "Remote Consultation",
  "Other",
];

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({
          name: "",
          email: "",
          country: "",
          projectType: "",
          budget: "",
          message: "",
        });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-30">
      {/* Header */}
      <section className="editorial-spacing mb-20 md:mb-30">
        <ScrollReveal>
          <p className="text-caption uppercase tracking-[0.15em] text-terracotta-600 mb-4">
            Get in Touch
          </p>
          <h1 className="font-serif text-display-lg text-charcoal-900 mb-8 max-w-3xl">
            Let&rsquo;s start a
            <br />
            <em className="italic">conversation</em>.
          </h1>
          <p className="text-body-lg text-charcoal-600 max-w-2xl leading-relaxed">
            Whether you have a clear vision or just a feeling, we&rsquo;d love to
            hear about your project. Fill out the form below or reach out
            directly — we respond to every inquiry within 24 hours.
          </p>
        </ScrollReveal>
      </section>

      <div className="editorial-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Form */}
          <ScrollReveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-caption uppercase tracking-wider text-charcoal-500 mb-3"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-plaster-300 py-3 text-charcoal-900 focus:border-charcoal-900 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-caption uppercase tracking-wider text-charcoal-500 mb-3"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-plaster-300 py-3 text-charcoal-900 focus:border-charcoal-900 focus:outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="country"
                    className="block text-caption uppercase tracking-wider text-charcoal-500 mb-3"
                  >
                    Country / Region *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-plaster-300 py-3 text-charcoal-900 focus:border-charcoal-900 focus:outline-none transition-colors"
                    placeholder="e.g. United Arab Emirates"
                  />
                </div>
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-caption uppercase tracking-wider text-charcoal-500 mb-3"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-plaster-300 py-3 text-charcoal-900 focus:border-charcoal-900 focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Select a project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="budget"
                  className="block text-caption uppercase tracking-wider text-charcoal-500 mb-3"
                >
                  Budget Range (USD)
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-plaster-300 py-3 text-charcoal-900 focus:border-charcoal-900 focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Select a budget range</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-caption uppercase tracking-wider text-charcoal-500 mb-3"
                >
                  Tell us about your project *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-plaster-300 py-3 text-charcoal-900 focus:border-charcoal-900 focus:outline-none transition-colors resize-none"
                  placeholder="Describe your vision, timeline, and any specific requirements..."
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="inline-flex items-center gap-3 bg-charcoal-900 text-cream-50 px-8 py-4 text-body-sm hover:bg-charcoal-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {formStatus === "submitting" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-cream-50/30 border-t-cream-50 rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Status Messages */}
              <AnimatePresence>
                {formStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 text-sage-700 bg-sage-50 p-4"
                  >
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <p className="text-body-sm">
                      Thank you! We&rsquo;ve received your message and will be in
                      touch within 24 hours.
                    </p>
                  </motion.div>
                )}
                {formStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 text-terracotta-700 bg-terracotta-50 p-4"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-body-sm">
                      Something went wrong. Please try again or email us directly
                      at hello@studioarc.design
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <div className="space-y-10">
              <div>
                <h3 className="font-serif text-xl text-charcoal-900 mb-6">
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:hello@studioarc.design"
                    className="flex items-center gap-4 text-charcoal-600 hover:text-terracotta-700 transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-charcoal-400 group-hover:text-terracotta-600" />
                    <span className="text-body-sm">hello@studioarc.design</span>
                  </a>
                  <a
                    href="tel:+971501234567"
                    className="flex items-center gap-4 text-charcoal-600 hover:text-terracotta-700 transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-charcoal-400 group-hover:text-terracotta-600" />
                    <span className="text-body-sm">+971 50 123 4567</span>
                  </a>
                  <a
                    href="https://wa.me/971501234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-charcoal-600 hover:text-terracotta-700 transition-colors group"
                  >
                    <MessageCircle className="w-5 h-5 text-charcoal-400 group-hover:text-terracotta-600" />
                    <span className="text-body-sm">WhatsApp</span>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl text-charcoal-900 mb-6">
                  Studio Address
                </h3>
                <div className="flex items-start gap-4 text-charcoal-600">
                  <MapPin className="w-5 h-5 text-charcoal-400 mt-0.5 shrink-0" />
                  <p className="text-body-sm leading-relaxed">
                    Building 7, Dubai Design District
                    <br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl text-charcoal-900 mb-6">
                  Office Hours
                </h3>
                <div className="flex items-start gap-4 text-charcoal-600">
                  <Clock className="w-5 h-5 text-charcoal-400 mt-0.5 shrink-0" />
                  <div className="text-body-sm leading-relaxed">
                    <p>Sunday – Thursday</p>
                    <p>9:00 AM – 6:00 PM GST</p>
                    <p className="text-charcoal-400 mt-2">
                      (GMT+4 — we accommodate calls across time zones)
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-plaster-100 p-8">
                <h3 className="font-serif text-lg text-charcoal-900 mb-3">
                  Book a Call
                </h3>
                <p className="text-body-sm text-charcoal-600 mb-4">
                  Prefer to talk? Schedule a free 30-minute discovery call at a
                  time that works for you.
                </p>
                <a
                  href="https://calendly.com/studioarc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-charcoal-900 hover:text-terracotta-700 transition-colors text-body-sm link-underline"
                >
                  Schedule on Calendly
                  <Clock className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
