import { PageHero } from "@/components/PageHero";
import { contactDetails } from "@/lib/siteContent";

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
        <ul className="space-y-4">
          {privacyPoints.map((point) => (
            <li key={point} className="flex gap-4 rounded-[24px] bg-slate-50 p-5">
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">✓</span>
              <p className="text-sm leading-7 text-slate-600">{point}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-[24px] border border-emerald-100 bg-emerald-50 px-6 py-5">
          <p className="text-sm leading-7 text-slate-700">
            For privacy or cookie questions, email us at{' '}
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
