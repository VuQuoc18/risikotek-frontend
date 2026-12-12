import type { Metadata } from "next";
import { MailForm, type Field } from "@/components/mail-form";
import { PageHero, SectionHead } from "@/components/page-hero";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, REPORT_PATH } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "Report a Crime | RisikoTek",
  description:
    "Report suspected financial crime, counterfeiting, scams or illicit trade to RisikoTek's investigations team.",
  alternates: { canonical: REPORT_PATH },
};

const categories = [
  "Fraud or scam",
  "Crypto or blockchain scam",
  "Money laundering",
  "Counterfeit goods or illicit trade",
  "Sanctions evasion",
  "Insurance fraud or corporate misconduct",
  "Other",
];

const fields: Field[] = [
  { name: "category", label: "Type of activity", type: "select", required: true, full: true, options: categories },
  { name: "where", label: "Country or region involved" },
  { name: "when", label: "When did it happen?" },
  {
    name: "parties",
    label: "People, companies, websites or wallets involved",
    type: "textarea",
  },
  { name: "details", label: "What happened?", type: "textarea", required: true },
  { name: "name", label: "Your name (optional)", autoComplete: "name" },
  { name: "contact", label: "How can we reach you? (optional)", autoComplete: "email" },
];

const steps = [
  { title: "Describe what you know", text: "Names, companies, websites, wallet addresses, dates, amounts and where it happened." },
  { title: "Keep your evidence", text: "Save messages, receipts, screenshots and transaction records. Do not alter them." },
  { title: "Send it to our team", text: "RisikoTek's investigators review reports and may contact you if you leave details." },
];

export default function ReportCrimePage() {
  return (
    <>
      <PageHero
        kicker="Report a Crime"
        title="Seen something that doesn't add up?"
        lead="Tell RisikoTek about suspected fraud, scams, money laundering, counterfeiting or illicit trade. Every report is read by our investigations team."
      />
      <section className="section">
        <div className="container">
          <div className="notice">
            <strong>In danger or need urgent help?</strong>
            <p>
              Contact your local police or emergency services first. RisikoTek is a private investigations and
              technology company, not a law enforcement agency. If you have lost money, also report it to your bank and
              to the police.
            </p>
          </div>
          <SectionHead kicker="How it works" title="Three steps to a useful report." />
          <div className="module-grid">
            {steps.map((s, i) => (
              <div key={s.title} className="module">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container contact-grid">
          <div>
            <div className="kicker">Your report</div>
            <h2 style={{ fontSize: "clamp(2rem,3.4vw,3rem)" }}>Tell us what happened.</h2>
            <p style={{ color: "var(--rt-gray)" }}>
              You can leave your name and contact details blank. Note that a report sent by email shows your email
              address to RisikoTek.
            </p>
            <div className="contact-details">
              <div>
                <strong>Email</strong>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
              <div>
                <strong>Phone</strong>
                <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
              </div>
            </div>
          </div>
          <MailForm
            id="report"
            subject="Crime report via website"
            fields={fields}
            submitLabel="Prepare report email"
            note={`This form opens your email app with the report addressed to ${CONTACT_EMAIL}. Nothing is sent until you press send there.`}
          />
        </div>
      </section>
    </>
  );
}
