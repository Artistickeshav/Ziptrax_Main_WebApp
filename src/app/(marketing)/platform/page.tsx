import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { flagshipApplications, platformPillars } from "@/lib/siteContent";

const platformDetails = [
  {
    title: "Cell auditing",
    description:
      "Assess quality, condition, and residual value so lithium-ion assets can be sorted for reuse, repurposing, or recovery.",
  },
  {
    title: "Remote performance monitoring",
    description:
      "Bring AI-led analytics and IoT-enabled hardware into the loop to understand performance and extend safe, useful operating life.",
  },
  {
    title: "Lifecycle decision support",
    description:
      "Use clearer data to determine when a battery should stay in service, shift to second-life duty, or move toward recovery.",
  },
];

const technologyApplications = [
  {
    name: "Investyz",
    fit: "Infrastructure intelligence layer",
    description:
      "Investyz extends the Ziptrax technology story into blockchain-backed infrastructure investing, where cleantech assets such as EV charging, storage, and energy projects are packaged into a digital investment experience.",
  },
  {
    name: "ZipBattery",
    fit: "Core diagnostics engine",
    description:
      "ZipBattery is the clearest product expression of Ziptrax’s AI and IoT stack, turning battery telemetry into usable diagnostics, safety insight, and performance optimization.",
  },
  {
    name: "Battery Aadhaar",
    fit: "Identity and traceability layer",
    description:
      "Battery Aadhaar represents the digital passport layer of the platform, giving each EV battery a lifecycle identity for traceability, compliance, warranty, and health records.",
  },
];

export default function PlatformPage() {
  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="Technology"
        title="AI-based battery lifecycle technology for EV, swapping, and BESS use cases"
        description="Ziptrax uses AI and IoT-enabled hardware to monitor lithium-ion batteries, improve decision-making, and extend battery life across multiple deployment environments."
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
            title="The Ziptrax platform story should stay practical"
            description="The strongest message here is not generic software language. It is battery-specific lifecycle work: monitoring, auditing, repurposing, and supporting second-life lithium-ion operations with clearer technical insight."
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
                src="/images/technology-analytics.jpg"
                alt="Battery analytics and monitoring interface"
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
          title="The flagship applications are how the platform becomes real"
          description="These three products are not separate from the technology story. They are the practical product surfaces through which Ziptrax expresses monitoring, digital identity, and infrastructure intelligence."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {technologyApplications.map((item, index) => (
            <article key={item.name} className="soft-card motion-card bg-white">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-slate-900">{item.name}</h2>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                  {item.fit}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
              <div className="mt-6 flex min-h-[5.5rem] items-center rounded-3xl bg-emerald-950/95 border border-emerald-800/50 p-4 shadow-sm shadow-slate-950/30">
                <Image
                  src={flagshipApplications[index].logo}
                  alt={`${item.name} logo`}
                  width={200}
                  height={72}
                  className="h-16 w-auto object-contain"
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
