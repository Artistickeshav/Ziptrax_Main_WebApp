import { PageHero } from "@/components/PageHero";

const privacyPoints = [
  "Ziptrax Cleantech Private Limited may collect information you submit through contact forms, email outreach, and business inquiry channels on this website.",
  "That information may include your name, company name, email address, phone number, and any project, partnership, or battery lifecycle requirements you choose to share.",
  "The information is used to respond to inquiries, discuss battery lifecycle solutions, improve website experience, and support legitimate business communication related to Ziptrax services.",
  "Basic website cookies or similar technologies may be used for site functionality, traffic understanding, and performance monitoring.",
  "Ziptrax does not present this page as legal advice or as a substitute for a formally reviewed compliance policy. For privacy-related questions, users should contact the company directly.",
];

export default function PrivacyAndCookiesPolicyPage() {
  return (
    <div className="space-y-12">
      <PageHero
        eyebrow="Legal"
        title="Privacy and Cookies Policy"
        description="This page outlines how Ziptrax Cleantech Private Limited may handle information shared through its website and communication channels."
      />

      <section className="motion-card rounded-[32px] border border-emerald-100 bg-white p-8 shadow-[0_24px_60px_rgba(148,163,184,0.08)]">
        <div className="space-y-4">
          {privacyPoints.map((point) => (
            <div key={point} className="motion-card rounded-[22px] border border-emerald-100 bg-slate-50 px-5 py-4">
              <p className="text-sm leading-7 text-slate-600">{point}</p>
            </div>
          ))}
        </div>

        <div className="motion-card mt-6 rounded-[22px] border border-emerald-100 bg-emerald-50 px-5 py-4">
          <p className="text-sm leading-7 text-slate-700">
            For questions about privacy, cookies, or data handling, contact{" "}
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
