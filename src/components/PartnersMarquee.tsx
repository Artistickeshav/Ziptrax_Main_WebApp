import Image from "next/image";
import { partnerMarquee } from "@/lib/siteContent";

const marqueeItems = [...partnerMarquee, ...partnerMarquee];

export function PartnersMarquee() {
  return (
    <section className="motion-card space-y-6 rounded-[36px] border border-emerald-100 bg-white px-0 py-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)]">
      <div className="px-8">
        <p className="section-eyebrow">Our partners</p>
        <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.04em] text-slate-900">
          Trusted partners powering battery lifecycle innovation
        </h2>
      </div>

      <div className="overflow-hidden">
        <div className="partners-marquee-track items-center">
          {marqueeItems.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="motion-card flex min-w-[240px] items-center justify-center rounded-3xl border border-emerald-100 bg-emerald-50 px-8 py-6 text-center shadow-sm"
            >
              <div className="relative h-14 w-[180px] overflow-hidden rounded-3xl bg-white/95 p-3 shadow-sm shadow-slate-200/40">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  sizes="180px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
