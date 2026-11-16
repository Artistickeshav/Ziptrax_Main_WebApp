import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { evTruLifeHref, flagshipApplications, investyzHref, platformPillars, zipAssetHref } from "@/lib/siteContent";

const platformDetails = [
  {
    title: "Cell auditing",
    description:
      "Verify cell and pack identity, chemistry, and certification so only safe, reuse-ready assets continue through the lifecycle.",
  },
  {
    title: "Remote performance monitoring",
    description:
      "Capture battery field behavior, temperature, and degradation signals so operators can detect issues before they become safety risks.",
  },
  {
    title: "Lifecycle decision support",
    description:
      "Use audit and performance data to decide whether a battery should remain in service, move to second-life use, or enter recovery.",
  },
];

const technologyApplications = [
  {
    name: "Investyz",
    href: investyzHref,
    fit: "Infrastructure intelligence layer",
    description:
      "Investyz gives investors visibility into battery infrastructure projects, supporting funding for EV charging, storage, and circular energy assets.",
  },
  {
    name: "EVTruLife",
    href: evTruLifeHref,
    fit: "EV fleet management",
    description:
      "EVTruLife is EVChamp's EV fleet management offering. Visit its website to learn more.",
  },
  {
    name: "ZipAsset",
    href: zipAssetHref,
    fit: "EV charging hardware",
    description:
      "ZipAsset offers AC and DC EV chargers from 6 kW to 240 kW for homes, businesses, fleets, and travel hubs.",
  },
];

export default function PlatformPage() {
  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="Technology"
        title="ESG-aligned battery lifecycle technology for EV, swapping, and BESS use cases"
        description="Ziptrax combines battery auditing, field monitoring, and lifecycle decision support to keep lithium-ion cells safe, reusable, and compliant across EV and storage deployments."
        actions={
          <Link
            href="/workflow"
            className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            See applications
          </Link>
        }
      />

      <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Capability map"
            title="Practical battery lifecycle capabilities"
            description="Focus on audit, monitoring, reuse, and recovery. This page shows how Ziptrax turns battery data into safer, more traceable lifecycle decisions."
          />
          <div className="space-y-4">
            {platformPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="motion-card rounded-[24px] border border-emerald-100 bg-white p-5 shadow-[0_18px_40px_rgba(148,163,184,0.08)]"
              >
                <h2 className="text-xl font-semibold text-slate-900">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="image-frame motion-card overflow-hidden rounded-[32px] border border-emerald-100 bg-white shadow-[0_24px_60px_rgba(15,118,110,0.08)]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/technology-section-image_main.png"
                alt="Technology section main image"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="image-zoom object-cover"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {platformDetails.map((detail) => (
              <div key={detail.title} className="soft-card motion-card bg-emerald-50">
                <h3 className="text-lg font-semibold text-slate-900">{detail.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{detail.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="Technology in products"
          title="These applications are the concrete product surfaces of the platform"
          description="Each product reflects a specific platform capability: audit and verification, battery identity, and infrastructure visibility for circular battery operations."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {technologyApplications.map((item, index) => (
            <article key={item.name} className="soft-card motion-card bg-white">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-slate-900">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="hover:text-emerald-700">
                      {item.name}
                    </a>
                  ) : (
                    item.name
                  )}
                </h2>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                  {item.fit}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
              <div className="mt-6 flex items-center justify-center">
                <div className="relative h-28 w-full max-w-[22rem] overflow-hidden rounded-[2rem] bg-slate-100 p-4 shadow-[0_16px_30px_rgba(15,23,42,0.08)]">
                  <div className={`relative h-full w-full overflow-hidden rounded-[1.75rem] p-3 ${item.name === "Investyz" || item.name === "ZipAsset" ? "bg-slate-950 border border-slate-700" : "bg-slate-50 border border-slate-200"}`}>
                    {flagshipApplications[index].logo ? (
                      <Image
                        src={flagshipApplications[index].logo}
                        alt={`${item.name} logo`}
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center font-heading text-2xl font-semibold text-emerald-700">
                        {item.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
