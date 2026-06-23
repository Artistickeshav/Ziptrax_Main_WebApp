import { PageHero } from "@/components/PageHero";
import { contactDetails } from "@/lib/siteContent";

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
        <ul className="space-y-4">
          {termsPoints.map((point) => (
            <li key={point} className="flex gap-4 rounded-[24px] bg-slate-50 p-5">
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">✓</span>
              <p className="text-sm leading-7 text-slate-600">{point}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-[24px] border border-emerald-100 bg-emerald-50 px-6 py-5">
          <p className="text-sm leading-7 text-slate-700">
            For formal commercial, technical, or legal queries, contact{' '}
            <a href={`mailto:${contactDetails.email}`} className="text-link font-semibold text-emerald-700 hover:text-emerald-800">
              {contactDetails.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
