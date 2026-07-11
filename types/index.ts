export interface Project {
  id: string;
  slug: string;
  title: string;
  category: "residential" | "commercial" | "hospitality";
  location: string;
  year: number;
  size: string;
  scope: string;
  description: string;
  heroImage: string;
  images: string[];
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  startingPrice: string;
  timeline: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  project: string;
}

export interface JournalEntry {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}
