import Image from "next/image";
import Link from "next/link";
import { contactDetails } from "@/lib/siteContent";

const footerLinks = [
  { label: "Technology", href: "/platform" },
  { label: "Applications", href: "/workflow" },
  { label: "Impact", href: "/impact" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "WhatsApp",
    href: contactDetails.whatsappHref,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M19.05 4.94A9.8 9.8 0 0 0 12.03 2C6.63 2 2.24 6.39 2.24 11.79c0 1.73.45 3.42 1.31 4.91L2 22l5.47-1.43a9.73 9.73 0 0 0 4.56 1.16h.01c5.39 0 9.79-4.39 9.79-9.79a9.72 9.72 0 0 0-2.78-7ZM12.04 20.1h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.24.85.86-3.16-.2-.33a8.15 8.15 0 0 1-1.25-4.36c0-4.48 3.65-8.13 8.14-8.13 2.17 0 4.21.84 5.74 2.38a8.07 8.07 0 0 1 2.39 5.76c0 4.48-3.65 8.13-8.14 8.13Zm4.46-6.08c-.24-.12-1.4-.69-1.62-.76-.22-.08-.38-.12-.54.12-.16.24-.62.76-.76.92-.14.16-.28.18-.52.06a6.58 6.58 0 0 1-1.94-1.2 7.22 7.22 0 0 1-1.34-1.66c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.79-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 1.99 0 1.17.86 2.31.98 2.47.12.16 1.68 2.57 4.07 3.6.57.25 1.01.39 1.36.5.57.18 1.08.15 1.49.09.45-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.05-.1-.21-.16-.45-.28Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: contactDetails.facebook,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M13.5 21v-7.03h2.36l.35-2.74H13.5V9.48c0-.79.22-1.33 1.35-1.33h1.45V5.7c-.25-.03-1.1-.1-2.1-.1-2.08 0-3.5 1.27-3.5 3.61v2.02H8.35v2.74h2.35V21h2.8Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: contactDetails.instagram,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 1.8A3.96 3.96 0 0 0 3.8 7.75v8.5a3.96 3.96 0 0 0 3.95 3.95h8.5a3.96 3.96 0 0 0 3.95-3.95v-8.5a3.96 3.96 0 0 0-3.95-3.95h-8.5Zm8.93 1.35a1.08 1.08 0 1 1 0 2.16 1.08 1.08 0 0 1 0-2.16ZM12 6.86A5.14 5.14 0 1 1 6.86 12 5.15 5.15 0 0 1 12 6.86Zm0 1.8A3.34 3.34 0 1 0 15.34 12 3.34 3.34 0 0 0 12 8.66Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: contactDetails.x,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-7.42L5.56 22H2.45l7.24-8.28L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18.1h1.72L7.26 3.8H5.42l12.38 16.3Z" />
      </svg>
    ),
  },
];

const legalLinks = [
  { label: "Privacy and Cookies Policy", href: "/privacy-and-cookies-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const businessDetails = [
  "CIN: U74999DL2016PTC309316",
  "H No. 24, Gujar Gali, Mohalla, Chandan Hola, Chhatarpur, New Delhi, Delhi 110074",
];

export function SiteFooter() {
  return (
    <footer className="mt-16 px-2 pb-4 pt-4">
      <div className="motion-card overflow-hidden rounded-[28px] border border-emerald-100 bg-white shadow-[0_22px_55px_rgba(15,118,110,0.08)]">
        <div className="grid gap-8 px-5 py-6 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.9fr] lg:px-8">
          <div className="space-y-4">
            <div className="space-y-3">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/assets/logos/ziptrax-logo.png"
                  alt="Ziptrax logo"
                  width={120}
                  height={40}
                  style={{ width: "auto" }}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <div className="max-w-md space-y-2">
                <h2 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.04em] text-slate-950">
                  Smarter battery lifecycle management for EV and energy storage.
                </h2>
                <p className="text-sm leading-6 text-slate-600">
                  Ziptrax Cleantech Private Limited focuses on ESG-aligned battery
                  lifecycle management, second-life deployment, and cleaner
                  cradle-to-grave operations for lithium-ion systems.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${contactDetails.email}`}
                className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {contactDetails.email}
              </a>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="icon-button inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
                Sitemap
              </p>
              <div className="mt-3 grid gap-2">
                {footerLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="footer-link text-sm text-slate-600 hover:text-emerald-700"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
                Legal
              </p>
              <div className="mt-3 grid gap-2">
                {legalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link text-sm text-slate-600 hover:text-emerald-700"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="motion-card rounded-[24px] border border-emerald-100 bg-slate-50 px-5 py-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
              Registered office
            </p>
            <p className="mt-3 font-semibold text-slate-900">ZIPTRAX CLEANTECH PRIVATE LIMITED</p>
            <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
              {businessDetails.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
            </div>
            <a
              href="https://maps.app.goo.gl/HtLJsqu6L8hSgnvW7"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-4 inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              View on map
            </a>
          </div>
        </div>

        <div className="border-t border-emerald-100 bg-slate-50/80 px-5 py-3 sm:px-6 lg:px-8">
          <div className="flex justify-center text-center text-xs text-slate-500">
            <p>(c) 2026 Ziptrax Cleantech Private Limited. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
