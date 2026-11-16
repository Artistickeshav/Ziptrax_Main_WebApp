import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { evTruLifeHref, impactPoints, impactStats, investyzHref, zipAssetHref } from "@/lib/siteContent";

const impactApplications = [
  {
    name: "Investyz",
    href: investyzHref,
    impact: "Unlocks participation in real infrastructure",
    description:
      "Investyz broadens the impact narrative by connecting capital formation with physical cleantech infrastructure, helping EV charging, storage, and energy assets feel investable and visible.",
  },
  {
    name: "EVTruLife",
    href: evTruLifeHref,
    impact: "Supports EV fleet operations",
    description:
      "EVTruLife brings EV fleet management into the cleantech ecosystem. Visit EVChamp to learn more.",
  },
  {
    name: "ZipAsset",
    href: zipAssetHref,
    impact: "Expands EV charging access",
    description:
      "ZipAsset offers AC and DC chargers from 6 kW to 240 kW for homes, businesses, fleets, and travel hubs.",
  },
];

export default function ImpactPage() {
  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="Impact"
        title="Battery circularity is not just sustainability language, it changes economics"
        description="Ziptrax's cleantech impact is strongest when it connects lifecycle management with real commercial outcomes: lower battery waste, more affordable deployment, stronger traceability, and smarter reuse of lithium-ion assets."
        actions={
          <Link
            href="/about"
            className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Learn about Ziptrax
          </Link>
        }
      />

      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="image-frame motion-card overflow-hidden rounded-[32px] border border-emerald-100 bg-white shadow-[0_24px_60px_rgba(15,118,110,0.08)]">
          <div className="relative aspect-[16/11]">
            <Image
              src="/images/sustainability-recycling.jpg"
              alt="Battery recycling and circular economy operations"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="image-zoom object-cover"
            />
          </div>
        </div>

        <div className="space-y-4">
          {impactPoints.map((point) => (
            <div key={point.title} className="soft-card motion-card bg-white">
              <h2 className="text-lg font-semibold text-slate-900">{point.title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{point.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="motion-card rounded-[36px] border border-emerald-100 bg-white p-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)]">
        <SectionHeader
          eyebrow="Reference points"
          title="Key metrics that matter for battery circularity"
          description="These numbers illustrate the battery life, capacity, and use cases that matter for EV and storage reuse."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((item) => (
            <div
              key={item.label}
              className="motion-card rounded-[24px] border border-emerald-100 bg-emerald-50 p-5 text-center"
            >
              <p className="font-heading text-3xl font-semibold text-emerald-700">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="Impact through products"
          title="The flagship applications make the impact claims more credible"
          description="These products translate the broad Ziptrax impact narrative into concrete outcomes across investment access, battery operations, and lifecycle accountability."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {impactApplications.map((item) => (
            <article key={item.name} className="soft-card motion-card bg-white">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
                {item.impact}
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="hover:text-emerald-700">
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
