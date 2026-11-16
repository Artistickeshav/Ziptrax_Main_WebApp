import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { evTruLifeHref, investyzHref, workflowSteps, zipAssetHref } from "@/lib/siteContent";

const workflowNotes = [
  "Second-life batteries still retain useful capacity, so operational judgment matters before disposal.",
  "Battery swapping, EV fleets, and stationary storage all need a better way to match battery condition with application fit.",
  "Cradle-to-grave battery management works best when lifecycle data is treated as a business asset, not just a technical afterthought.",
];

const applicationMappings = [
  {
    name: "Investyz",
    href: investyzHref,
    role: "Capital access for physical infrastructure",
    description:
      "Investyz belongs in the applications narrative because it connects the Ziptrax ecosystem to deployable real-world infrastructure such as EV charging, battery storage, renewable energy, and data centers.",
  },
  {
    name: "EVTruLife",
    href: evTruLifeHref,
    role: "EV fleet operations",
    description:
      "EVTruLife connects the applications narrative to EV fleet management. Visit EVChamp to learn more.",
  },
  {
    name: "ZipAsset",
    href: zipAssetHref,
    role: "EV charging infrastructure deployment",
    description:
      "ZipAsset offers AC and DC chargers from 6 kW to 240 kW for homes, businesses, fleets, and travel hubs.",
  },
];

export default function WorkflowPage() {
  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="Applications"
        title="From auditing to repurposing, Ziptrax fits the full battery operating journey"
        description="This workflow maps auditing, second-life assessment, refabrication, sales, and cleaner handoffs across the battery lifecycle."
        actions={
          <Link
            href="/impact"
            className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            View impact
          </Link>
        }
      />

      <section className="motion-card grid gap-8 rounded-[36px] border border-emerald-100 bg-white p-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Use flow"
            title="A battery should move through a managed lifecycle, not a blind one"
            description="Ziptrax helps teams evaluate, monitor, repurpose, and redeploy batteries across EV and storage ecosystems."
          />
          <div className="image-frame motion-card overflow-hidden rounded-[28px] border border-emerald-100">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/ecosystem-warehouse.jpg"
                alt="Battery and energy storage operations environment"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="image-zoom object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {workflowSteps.map((item) => (
            <div key={item.step} className="soft-card motion-card bg-stone-50">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-semibold text-white">
                  {item.step}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {workflowNotes.map((note) => (
          <div key={note} className="soft-card motion-card bg-white">
            <p className="text-sm leading-7 text-slate-600">{note}</p>
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="Flagship applications in workflow"
          title="Each application supports a different part of the operating chain"
          description="When viewed through the applications lens, the three flagship products reinforce different parts of the same lifecycle workflow rather than competing for attention."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {applicationMappings.map((item) => (
            <article key={item.name} className="soft-card motion-card bg-white">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
                {item.role}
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
