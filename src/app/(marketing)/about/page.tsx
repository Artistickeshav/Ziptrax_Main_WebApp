import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { aboutPrinciples } from "@/lib/siteContent";

const milestones = [
  {
    year: "2016",
    title: "Inception",
    description:
      "The original Ziptrax story began around urban mining and the recovery of critical battery materials such as lithium, cobalt, nickel, and copper.",
  },
  {
    year: "2017",
    title: "R&D stage",
    description:
      "The company identified the need for better battery lifecycle monitoring and recognized that many discarded lithium-ion batteries still retained useful residual capacity.",
  },
  {
    year: "2018",
    title: "AI and prototypes",
    description:
      "Prototype batteries for different applications were built using second-life cells to validate use cases and collect real-world performance data.",
  },
  {
    year: "2019+",
    title: "Commercialization path",
    description:
      "The company shifted toward standardizing product designs, refining specifications, and taking lifecycle management to market.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="About"
        title="A cleantech company story built around battery life extension and second-life value"
        description="Ziptrax is positioned around lithium-ion lifecycle management, AI-driven monitoring, and a cradle-to-grave approach for EV and BESS battery systems."
        actions={
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Contact the team
          </Link>
        }
      />

      <section className="motion-card grid gap-8 rounded-[36px] border border-emerald-100 bg-white p-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)] lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Positioning"
            title="Ziptrax sits at the intersection of EV systems, battery data, and circularity"
            description="This page now stays close to the company’s actual public narrative instead of abstract brand language."
          />
          <div className="space-y-4">
            {aboutPrinciples.map((item) => (
              <div key={item} className="motion-card rounded-[24px] border border-emerald-100 bg-stone-50 p-5">
                <p className="text-sm leading-7 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="image-frame motion-card overflow-hidden rounded-[30px] border border-emerald-100 bg-white">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/about-team.jpg"
                alt="Team working on clean technology and battery systems"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="image-zoom object-cover"
              />
            </div>
          </div>
          <div className="soft-card motion-card bg-emerald-50">
            <p className="text-sm leading-7 text-slate-600">
              The company’s messaging emphasizes longer battery life, smarter systems, and practical second-life value.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="Timeline"
          title="The company’s progression from early research to commercialization"
          description="This timeline shows how Ziptrax moved from research to battery lifecycle deployment and second-life solutions."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {milestones.map((milestone) => (
            <article key={milestone.year} className="soft-card motion-card bg-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                {milestone.year}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{milestone.title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">{milestone.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
