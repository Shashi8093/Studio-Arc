# Studio Arc — Interior Design Studio Website

A production-ready, editorial-style portfolio website for a boutique interior design studio targeting international clients. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

Website Like: https://studio-arc-tawny.vercel.app/

## Features

- **Editorial Design Language**: Asymmetric layouts, generous whitespace, serif/sans typography pairing (Playfair Display + Inter), warm earthy color palette
- **7 Pages**: Home, Projects (filterable portfolio), Project Detail, About/Studio, Services, Contact, Journal (blog)
- **Animations**: Scroll-triggered reveals, parallax images, custom cursor (desktop), smooth page transitions via Framer Motion
- **SEO Optimized**: Meta tags, Open Graph, sitemap.xml, robots.txt, semantic HTML
- **Performance**: Optimized images via next/image, lazy loading, responsive at 375px/768px/1440px
- **Accessibility**: Proper alt text, semantic HTML, keyboard navigation, ARIA labels
- **Contact Form**: API route with Resend integration (optional), form validation
- **International Focus**: USD pricing, remote consultation emphasis, timezone-friendly contact

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS (custom theme — no default look)
- Framer Motion
- Lucide React icons
- next/image optimization

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd studio-arc

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Resend API key (optional)

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | Resend API key for contact form emails | No |
| `FROM_EMAIL` | Sender email address | No |
| `TO_EMAIL` | Recipient email address | No |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import into Vercel
3. Add environment variables in Vercel dashboard
4. Deploy with zero config

```bash
# Build for production
npm run build
```

## Project Structure

```
app/
  ├── page.tsx              # Home page
  ├── layout.tsx            # Root layout with metadata
  ├── globals.css           # Global styles & Tailwind
  ├── about/                # About/Studio page
  ├── contact/              # Contact page with form
  ├── journal/              # Blog listing
  ├── journal/[slug]/       # Blog detail
  ├── projects/             # Portfolio grid
  ├── projects/[slug]/      # Project detail
  ├── services/             # Services & pricing
  ├── api/contact/          # Contact form API route
  ├── sitemap.ts            # Dynamic sitemap
  └── robots.ts             # Robots.txt

components/
  ├── layout/               # Navigation, Footer
  ├── sections/             # Page sections (Hero, Projects, etc.)
  └── ui/                   # Reusable UI components

lib/
  ├── data.ts               # Projects, services, testimonials data
  └── utils.ts              # Utility functions

types/
  └── index.ts              # TypeScript interfaces

public/
  └── images/               # Static images
```

## Customization

### Changing the Studio Name

Search and replace "Studio Arc" across all files, or update the logo component in `components/layout/Navigation.tsx`.

### Adding Projects

Edit `lib/data.ts` and add new entries to the `projects` array. Each project needs:
- `id`, `slug`, `title`, `category`, `location`, `year`, `size`, `scope`, `description`
- `heroImage` and `images` arrays with Unsplash URLs

### Changing Colors

Edit `tailwind.config.ts` in the `colors` section. The current palette uses:
- Plaster (warm neutrals)
- Terracotta (accent)
- Sage (secondary)
- Charcoal (text)
- Cream (background)

## License

MIT
