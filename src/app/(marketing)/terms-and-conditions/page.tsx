import { PageHero } from "@/components/PageHero";

const termsPoints = [
  "The content on this website is provided for general information about Ziptrax Cleantech Private Limited, its battery lifecycle work, and its cleantech capabilities.",
  "Website content should not be treated as a binding commercial commitment, technical guarantee, regulatory statement, or legal representation unless separately confirmed in writing by the company.",
  "Users should not misuse the website, attempt unauthorized access, or reproduce branded content, text, or visuals in a misleading way.",
  "Any project scope, partnership terms, technical deployment details, pricing, and service commitments are subject to separate discussion and written agreement with Ziptrax.",
  "By using this website, visitors agree to engage with the content responsibly and to contact Ziptrax directly for formal business, legal, or operational clarifications.",
];

export default function TermsAndConditionsPage() {
  return (
    <div className="space-y-12">
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These terms describe the general use expectations for the Ziptrax Cleantech website and its informational content."
      />

      <section className="motion-card rounded-[32px] border border-emerald-100 bg-white p-8 shadow-[0_24px_60px_rgba(148,163,184,0.08)]">
        <div className="space-y-4">
          {termsPoints.map((point) => (
            <div key={point} className="motion-card rounded-[22px] border border-emerald-100 bg-slate-50 px-5 py-4">
              <p className="text-sm leading-7 text-slate-600">{point}</p>
            </div>
          ))}
        </div>

        <div className="motion-card mt-6 rounded-[22px] border border-emerald-100 bg-emerald-50 px-5 py-4">
          <p className="text-sm leading-7 text-slate-700">
            For formal commercial or legal queries, contact{" "}
            <a href="mailto:hello@ziptrax.in" className="text-link font-semibold text-emerald-700 hover:text-emerald-800">
              hello@ziptrax.in
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
