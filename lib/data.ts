import { Project, Service, Testimonial, JournalEntry } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    slug: "villa-serenata-dubai",
    title: "Villa Serenata",
    category: "residential",
    location: "Dubai, UAE",
    year: 2024,
    size: "8,500 sq ft",
    scope: "Full Interior Design & Styling",
    description:
      "A contemporary villa nestled in the hills of Emirates Hills, where Mediterranean warmth meets modern minimalism. The design draws from the client's dual heritage — Italian roots and Dubai living — creating spaces that breathe with light, texture, and quiet luxury. Terrazzo floors flow seamlessly between indoor and outdoor spaces, while custom plasterwork walls create a gallery-like backdrop for curated art and furniture.",
    heroImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&h=800&fit=crop&q=80",
    ],
    featured: true,
  },
  {
    id: "2",
    slug: "the-merchant-house-london",
    title: "The Merchant House",
    category: "commercial",
    location: "Shoreditch, London",
    year: 2024,
    size: "4,200 sq ft",
    scope: "Interior Architecture & Design",
    description:
      "A boutique co-working space and members' club in the heart of East London. The brief was to create an environment that felt like a private residence rather than an office — intimate corners, a library, a hidden bar, and workspaces that borrow from the language of dining rooms and studies. Raw plaster walls, aged brass, and deep velvet upholstery create a sense of permanence and warmth.",
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1200&h=800&fit=crop&q=80",
    ],
    featured: true,
  },
  {
    id: "3",
    slug: "casa-mare-mykonos",
    title: "Casa Mare",
    category: "residential",
    location: "Mykonos, Greece",
    year: 2023,
    size: "3,800 sq ft",
    scope: "Interior Design & Furniture Curation",
    description:
      "A cliffside retreat on the Aegean coast, designed as a sanctuary from the island's summer crowds. The interiors embrace the Cycladic vernacular — whitewashed walls, hand-plastered surfaces, and locally sourced stone — while introducing contemporary furniture and art that speak to the owner's international sensibility. Every window frames the sea.",
    heroImage:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop&q=80",
    ],
    featured: true,
  },
  {
    id: "4",
    slug: "the-olive-tree-marrakech",
    title: "The Olive Tree",
    category: "hospitality",
    location: "Marrakech, Morocco",
    year: 2023,
    size: "12,000 sq ft",
    scope: "Full Hotel Design & Branding",
    description:
      "A twelve-suite riad hotel in the medina, where traditional Moroccan craftsmanship meets restrained European elegance. Each suite is unique, drawing from different regions of Morocco — Fez zellige, Beni Ourain rugs, Tadelakt walls — unified by a palette of warm earth tones and natural materials. The courtyard features a centuries-old olive tree and a shallow reflecting pool.",
    heroImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&h=800&fit=crop&q=80",
    ],
    featured: true,
  },
  {
    id: "5",
    slug: "park-avenue-penthouse",
    title: "Park Avenue Penthouse",
    category: "residential",
    location: "New York, USA",
    year: 2024,
    size: "5,200 sq ft",
    scope: "Interior Renovation & Styling",
    description:
      "A full-floor penthouse overlooking Central Park, reimagined for a family of art collectors. The design creates a neutral, gallery-like canvas — pale plaster walls, wide-plank oak floors, carefully calibrated lighting — that allows the art collection to take center stage while the architecture itself remains quietly beautiful.",
    heroImage:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&h=800&fit=crop&q=80",
    ],
    featured: false,
  },
  {
    id: "6",
    slug: "atelier-boutique-singapore",
    title: "Atelier Boutique",
    category: "commercial",
    location: "Orchard Road, Singapore",
    year: 2023,
    size: "1,800 sq ft",
    scope: "Retail Interior Design",
    description:
      "A luxury fashion boutique designed as a living space rather than a shop. Fitting rooms are hidden behind floor-to-ceiling curtains, the cash desk is a carved stone block, and clothing is displayed on sculptural brass rails. The experience is intimate, slow, and deeply personal.",
    heroImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&h=800&fit=crop&q=80",
    ],
    featured: false,
  },
  {
    id: "7",
    slug: "la-casa-del-sol-tulum",
    title: "La Casa del Sol",
    category: "residential",
    location: "Tulum, Mexico",
    year: 2024,
    size: "4,500 sq ft",
    scope: "Architecture & Interior Design",
    description:
      "A beachfront villa where indoor and outdoor living dissolve into one another. The house is built around a central courtyard with a chukum pool, and every room opens to the jungle or the sea. Materials are entirely local — chukum plaster, tzalam wood, handmade terracotta tiles.",
    heroImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop&q=80",
    ],
    featured: false,
  },
  {
    id: "8",
    slug: "the-sandpiper-hotel",
    title: "The Sandpiper",
    category: "hospitality",
    location: "Barbados",
    year: 2023,
    size: "6,500 sq ft",
    scope: "Restaurant & Bar Design",
    description:
      "A beachfront restaurant and bar for a historic hotel, redesigned to feel like a private island home. Open-air dining under a thatched roof, a raw bar carved from coral stone, and a rum library with 200-year-old beams. The design celebrates Barbadian craft and tropical modernism.",
    heroImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=1000&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&q=80",
    ],
    featured: false,
  },
];

export const services: Service[] = [
  {
    id: "residential",
    title: "Residential Design",
    description:
      "From city apartments to countryside estates, we create homes that reflect your life, your travels, and your values. Every project begins with deep listening — understanding how you live, what you collect, where you've been — and ends with a space that feels unmistakably yours.",
    features: [
      "Full interior architecture and design",
      "Custom furniture and millwork design",
      "Art curation and placement",
      "Lighting design and specification",
      "Material and finish selection",
      "Project management and installation",
    ],
    startingPrice: "$150,000",
    timeline: "8–18 months",
  },
  {
    id: "commercial",
    title: "Commercial Spaces",
    description:
      "Offices, boutiques, restaurants, and hotels that feel less like commercial spaces and more like private residences. We believe the best commercial interiors create emotional connections — they make people want to stay longer, return often, and tell their friends.",
    features: [
      "Space planning and interior architecture",
      "Brand-aligned environmental design",
      "Custom fixtures and furniture",
      "Wayfinding and signage design",
      "FF&E procurement and installation",
      "Post-occupancy evaluation",
    ],
    startingPrice: "$200,000",
    timeline: "6–14 months",
  },
  {
    id: "hospitality",
    title: "Hospitality Design",
    description:
      "Hotels, restaurants, and retreats that tell a story from the moment a guest arrives. We design for the full sensory experience — the way light falls in the morning, the sound of footsteps on stone, the scent of natural materials aging gracefully.",
    features: [
      "Guest room and suite design",
      "Restaurant and bar concept development",
      "Spa and wellness space design",
      "Lobby and public area design",
      "Brand identity integration",
      "Operational flow optimization",
    ],
    startingPrice: "$300,000",
    timeline: "12–24 months",
  },
  {
    id: "styling",
    title: "Styling & Curation",
    description:
      "For spaces that need a finishing touch — or a complete reset. Our styling service brings together art, objects, textiles, and plants to create layers of personality and warmth. Perfect for clients who love their architecture but need help making it feel like home.",
    features: [
      "Art and object sourcing",
      "Textile and soft furnishing selection",
      "Floral and plant styling",
      "Bookshelf and display curation",
      "Seasonal refresh programs",
      "Personal shopping for the home",
    ],
    startingPrice: "$25,000",
    timeline: "2–6 weeks",
  },
  {
    id: "consultation",
    title: "Remote Consultation",
    description:
      "For international clients and those who prefer a lighter touch, our remote consultation service provides expert guidance wherever you are in the world. Through video calls, detailed mood boards, and curated shopping lists, we help you transform your space from afar.",
    features: [
      "Virtual design consultations",
      "Mood board and concept development",
      "Shopping lists and vendor connections",
      "Layout and space planning advice",
      "Color and material guidance",
      "Ongoing email support",
    ],
    startingPrice: "$5,000",
    timeline: "4–8 weeks",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Amira Al-Rashid",
    role: "Private Client",
    location: "Dubai, UAE",
    quote:
      "Studio Arc understood our family in a way no other designer had. They didn't just design a house — they created a home that tells our story. Every corner holds a memory, every material has meaning.",
    project: "Villa Serenata",
  },
  {
    id: "2",
    name: "James Whitfield",
    role: "CEO, The Merchant House",
    location: "London, UK",
    quote:
      "The space they've created has completely transformed how our members work and connect. It's not an office — it's a second home. Our retention rates have never been higher.",
    project: "The Merchant House",
  },
  {
    id: "3",
    name: "Elena Papadopoulos",
    role: "Private Client",
    location: "Athens, Greece",
    quote:
      "Working remotely with Studio Arc was seamless. They understood the light, the landscape, and the culture of Mykonos better than local designers we'd interviewed. The result is pure magic.",
    project: "Casa Mare",
  },
  {
    id: "4",
    name: "Fatima Benali",
    role: "Owner, The Olive Tree",
    location: "Marrakech, Morocco",
    quote:
      "They honored our heritage while bringing a fresh, international perspective. Guests constantly ask who designed the hotel. It's become part of our brand story.",
    project: "The Olive Tree",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    id: "1",
    slug: "the-art-of-slow-living",
    title: "The Art of Slow Living: Designing Spaces That Breathe",
    excerpt:
      "In a world obsessed with speed, we believe the best interiors are designed slowly. Here's why patience is the ultimate luxury in design.",
    date: "2024-06-15",
    category: "Philosophy",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop&q=80",
    readTime: "6 min read",
  },
  {
    id: "2",
    slug: "materials-that-age-beautifully",
    title: "Materials That Age Beautifully: A Guide to Patina",
    excerpt:
      "From brass that darkens to marble that etches, we explore the materials that get better with time — and how to design with aging in mind.",
    date: "2024-05-22",
    category: "Materials",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80",
    readTime: "8 min read",
  },
  {
    id: "3",
    slug: "designing-for-remote-clients",
    title: "Designing for Remote Clients: How We Work Across Borders",
    excerpt:
      "Our process for working with international clients — from Dubai to New York, from London to Singapore. Trust, technology, and taste transcend distance.",
    date: "2024-04-10",
    category: "Process",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&q=80",
    readTime: "5 min read",
  },
];
