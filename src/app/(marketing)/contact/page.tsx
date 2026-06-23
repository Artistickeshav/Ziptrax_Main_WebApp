import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import MailToButton from "@/components/MailToButton";
import { contactCards, contactDetails } from "@/lib/siteContent";

const officeDetails = [
  "ZIPTRAX CLEANTECH PRIVATE LIMITED",
  "CIN: U74999DL2016PTC309316",
  "H No. 24, Gujar Gali, Mohalla, Chandan Hola, Chhatarpur, New Delhi, Delhi 110074",
  `WhatsApp: ${contactDetails.whatsappNumber}`,
];

export default function ContactPage() {
  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="Contact"
        title="Talk to Ziptrax about battery lifecycle, second-life, and cleantech deployment"
        description="Reach out to Ziptrax for partnerships, inquiries, and battery lifecycle solutions."
        actions={<MailToButton email={contactDetails.email} subject="Inquiry from website" className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">Email {contactDetails.email}</MailToButton>}
      />

      <section className="grid gap-5 lg:grid-cols-3">
        {contactCards.map((card) => (
          <div key={card.title} className="soft-card motion-card bg-white">
            <h2 className="text-xl font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
          </div>
        ))}
      </section>

      <section className="motion-card rounded-[36px] border border-emerald-100 bg-white p-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)]">
        <SectionHeader
          eyebrow="Get in touch"
          title="Contact details for inquiries and partnerships"
          description="Use this address and email to connect with the team directly."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            {officeDetails.map((detail) => (
              <div key={detail} className="motion-card rounded-[24px] border border-emerald-100 bg-stone-50 p-5">
                <p className="text-sm leading-7 text-slate-600">{detail}</p>
              </div>
            ))}
          </div>

          <div className="soft-card motion-card bg-emerald-50">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Email and WhatsApp
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <p>Primary contact: {contactDetails.email}</p>
              <p>WhatsApp: {contactDetails.whatsappNumber}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <MailToButton email={contactDetails.email} subject="Inquiry from website" className="btn-primary inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
                Email {contactDetails.email}
              </MailToButton>
              <a
                href={contactDetails.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
              >
                Message on WhatsApp
              </a>
              <Link
                href="/"
                className="btn-secondary inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
              >
                Back to homepage
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
