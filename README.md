
# Ziptrax Cleantech Website

The Ziptrax Cleantech website is a responsive marketing site for Ziptrax Cleantech Private Limited. It presents the company’s battery lifecycle work across EV, battery-swapping, and battery energy storage system (BESS) use cases.

The site explains Ziptrax’s focus on:

- Battery auditing and lifecycle intelligence
- ESG monitoring, traceability, and compliance
- Second-life lithium-ion battery applications
- Refabrication, redeployment, and responsible recovery
- Cleantech products including Investyz, ZipBattery, and Battery Aadhaar

## Tech stack

- [Next.js](https://nextjs.org/) 16 with the App Router and Turbopack
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4 via PostCSS
- [Framer Motion](https://motion.dev/) for motion-ready UI dependencies
- ESLint with the Next.js Core Web Vitals and TypeScript configurations

The application uses Google-hosted `Inter` and `Space Grotesk` fonts through `next/font`.

## Requirements

- Node.js with npm
- A modern browser

The repository does not currently require environment variables, a database, or an external API for local development.

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server with Turbopack |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally; run `npm run build` first |

## Site map

The marketing route group is stored in `src/app/(marketing)`. The parentheses are a Next.js route-group convention and do not appear in the public URLs.

| URL | Page |
| --- | --- |
| `/` | Homepage with the company overview, capabilities, impact highlights, and partner marquee |
| `/platform` | Technology, battery auditing, monitoring, lifecycle decision support, and product surfaces |
| `/workflow` | Battery lifecycle workflow from audit through second-life deployment and recovery |
| `/impact` | Circularity outcomes, reference metrics, and impact through the flagship applications |
| `/about` | Company positioning, leadership, and timeline from inception to commercialization |
| `/contact` | Inquiry channels, registered office details, email, and WhatsApp contact links |
| `/privacy-and-cookies-policy` | Privacy and cookies information |
| `/terms-and-conditions` | Website terms and conditions |

## Project structure

```text
src/
├── app/
│   ├── layout.tsx                    # Root metadata, fonts, and document shell
│   ├── globals.css                   # Tailwind import and shared visual styles
│   ├── (marketing)/
│   │   ├── layout.tsx                # Shared navigation, page container, and footer
│   │   └── .../page.tsx              # Public marketing pages
│   └── api/contact/                  # Reserved directory; no active API route currently
├── components/
│   ├── NavBar.tsx                    # Responsive site navigation
│   ├── SiteFooter.tsx                # Sitemap, legal links, social links, and office details
│   ├── PageHero.tsx                  # Shared page hero
│   ├── SectionHeader.tsx              # Shared section heading
│   ├── PartnersMarquee.tsx            # Partner logo marquee on the homepage
│   ├── TimelineCarousel.tsx           # Client-side auto-advancing company timeline
│   └── MailToButton.tsx               # Reusable mailto link button
└── lib/
	└── siteContent.ts                 # Shared marketing copy, contact data, logos, and links

public/
├── images/                            # Photography, founder portraits, and page imagery
└── assets/
	├── illustrations/                 # Product and technology illustrations
	└── logos/                          # Ziptrax, product, and partner logos
```

## Content and asset updates

### Marketing copy and links

Shared content lives in [`src/lib/siteContent.ts`](src/lib/siteContent.ts), including:

- Homepage highlights and platform pillars
- Workflow steps and impact points
- Founder and company positioning references
- Contact email, phone, WhatsApp, and social links
- Partner logos and flagship application details

Page-specific copy and layout live in the corresponding `page.tsx` file under `src/app/(marketing)`.

### Images and logos

Place public assets under `public/`. Reference them from components with root-relative paths such as `/images/hero-cleantech-battery.png` or `/assets/logos/ziptrax-logo.png`.

When adding an image with `next/image`:

- Use `fill` inside a parent with an explicit aspect ratio for responsive editorial images.
- Use `width` and `height` for fixed-size images such as logos and portraits.
- Preserve the image aspect ratio when applying CSS dimensions by setting the other dimension to `auto` where needed.
- Provide descriptive `alt` text.

## Contact behavior

The contact page does not submit to a backend. It provides:

- `mailto:` links to `hello@ziptrax.in`
- A WhatsApp link using the configured number in `siteContent.ts`
- Social links and a Google Maps link from the shared footer

To add a real inquiry form, create an API route under `src/app/api/contact/route.ts`, add server-side validation, and document any required environment variables here before wiring the page to it.

## Styling and UI conventions

Global styling is defined in `src/app/globals.css` and uses Tailwind CSS utilities alongside shared classes such as `motion-card`, `soft-card`, `image-frame`, and `section-eyebrow`.

The visual system uses a light green and slate palette, rounded surfaces, responsive grid layouts, subtle hover motion, and responsive image framing. Shared navigation and footer behavior comes from `src/app/(marketing)/layout.tsx`, so new public marketing pages should be added inside that route group to inherit the site shell.

## Validation before a pull request

Run the checks that match the change:

```bash
npm run lint
npm run build
```

For visual changes, also run `npm run dev` and check the affected page at desktop and mobile widths. Pay particular attention to navigation, image cropping, marquee overflow, the timeline carousel, external links, and footer layout.

## Production deployment

This is a standard Next.js application and can be deployed to a Node-compatible hosting provider or Vercel.

Build and run it locally in production mode with:

```bash
npm run build
npm run start
```

The current `next.config.ts` uses the default configuration and does not define custom image hosts, rewrites, redirects, or runtime settings. If remote images or server-side integrations are introduced, update that configuration and this README together.

## Company contact

For website inquiries, use `hello@ziptrax.in` or the contact details presented on the `/contact` page.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
