import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <section className="hero-panel motion-card rounded-[36px] border border-emerald-100 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(241,248,243,0.96))] p-8 shadow-[0_30px_80px_rgba(15,118,110,0.08)] sm:p-10">
      <div className="max-w-3xl space-y-5">
        <p className="section-eyebrow">{eyebrow}</p>
        <h1 className="font-heading text-4xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>
        {actions ? <div className="flex flex-col gap-3 pt-2 sm:flex-row">{actions}</div> : null}
      </div>
    </section>
  );
}
