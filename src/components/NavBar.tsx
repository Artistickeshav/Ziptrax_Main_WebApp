"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Technology", href: "/platform" },
  { label: "Applications", href: "/workflow" },
  { label: "Impact", href: "/impact" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mb-8">
      <div className="motion-card rounded-[28px] border border-emerald-100 bg-white/88 px-5 py-4 shadow-[0_20px_60px_rgba(22,101,52,0.08)] backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-14 items-center rounded-2xl bg-white/95 px-4 py-2 shadow-sm shadow-slate-200/40">
              <Image
                src="/assets/logos/ziptrax-logo.png"
                alt="Ziptrax logo"
                width={164}
                height={48}
                style={{ width: "auto" }}
                className="h-12 w-auto object-contain"
                priority
              />
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${
                    active ? "text-emerald-700" : "hover:text-emerald-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-primary hidden rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 md:inline-flex"
            >
              Talk to Ziptrax
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="icon-button inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 md:hidden"
              aria-label="Toggle navigation"
            >
              <span className="text-lg">{open ? "X" : "+"}</span>
            </button>
          </div>
        </div>

        {open ? (
          <div className="mt-4 grid gap-2 rounded-[22px] border border-emerald-100 bg-emerald-50/80 p-3 md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-emerald-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
