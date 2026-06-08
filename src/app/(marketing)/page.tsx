import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { SectionHeader } from "@/components/SectionHeader";
import { homepageHighlights, impactPoints, platformPillars } from "@/lib/siteContent";

const previewPages = [
  {
    title: "Technology",
    description:
      "Understand how Ziptrax frames AI-led battery monitoring, lifecycle insight, and circular battery management.",
    href: "/platform",
  },
  {
    title: "Applications",
    description:
      "Follow how auditing, repurposing, refabrication, and redeployment fit real EV, swapping, and storage workflows.",
    href: "/workflow",
  },
  {
    title: "Impact",
    description:
      "See the affordability, sustainability, and recovery outcomes the company is trying to enable.",
    href: "/impact",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr]">
        <PageHero
          eyebrow="Ziptrax Cleantech"
          title="Longer-life, smarter lithium-ion battery systems for EV and energy storage"
          description="Ziptrax Cleantech Private Limited presents itself as a battery lifecycle company focused on AI-based monitoring, second-life lithium-ion use, and cleaner cradle-to-grave battery management for EV, swapping, and BESS applications."
          actions={
            <>
              <Link
                href="/platform"
                className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Explore technology
              </Link>
              <Link
                href="/contact"
                className="btn-secondary inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
              >
                Contact Ziptrax
              </Link>
            </>
          }
        />

        <div className="grid gap-4">
          <div className="image-frame motion-card overflow-hidden rounded-[32px] border border-emerald-100 bg-white shadow-[0_24px_60px_rgba(15,118,110,0.12)]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/hero-cleantech-battery.png"
                alt="Clean energy battery system with solar panels and wind turbines"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="image-zoom object-cover"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {homepageHighlights.map((item) => (
              <div
                key={item}
                className="motion-card rounded-[24px] border border-emerald-100 bg-white p-4 text-sm leading-6 text-slate-600 shadow-[0_18px_40px_rgba(148,163,184,0.08)]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="What Ziptrax does"
          title="Battery lifecycle management with second-life thinking built in"
          description="Ziptrax focuses on auditing lithium-ion assets, monitoring performance, deciding second-life fit, and extending battery value before recovery."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {previewPages.map((page) => (
            <article key={page.href} className="soft-card motion-card bg-white">
              <h2 className="text-2xl font-semibold text-slate-900">{page.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{page.description}</p>
              <Link
                href={page.href}
                className="text-link mt-6 inline-flex text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Visit page
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="motion-card grid gap-8 rounded-[36px] border border-emerald-100 bg-white p-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)] lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow="Core capabilities"
            title="Three pillars now reflect the real Ziptrax narrative"
            description="Instead of talking about page structure, the homepage now anchors the company around lifecycle intelligence, AI-backed monitoring, and circular battery operations."
          />
          <div className="mt-6 space-y-4">
            {platformPillars.map((pillar) => (
              <div key={pillar.title} className="motion-card rounded-[24px] border border-emerald-100 bg-emerald-50 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            eyebrow="Why it matters"
            title="Cleaner economics for EV and storage batteries"
            description="The company’s story connects operational visibility with affordability, sustainability, and second-life deployment across battery-heavy use cases."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {impactPoints.slice(0, 2).map((point) => (
              <div key={point.title} className="motion-card rounded-[24px] border border-emerald-100 bg-stone-50 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{point.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{point.description}</p>
              </div>
            ))}
            <div className="image-frame motion-card overflow-hidden rounded-[24px] border border-emerald-100 sm:col-span-2">
              <div className="relative aspect-[16/9]">
                <Image
                  src="/images/impact-battery-storage.png"
                  alt="Battery storage system supporting clean energy infrastructure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="image-zoom object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnersMarquee />
    </div>
  );
}
