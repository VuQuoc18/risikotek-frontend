import type { Metadata } from "next";
import Link from "next/link";
import { MailForm, type Field } from "@/components/mail-form";
import { PageHero } from "@/components/page-hero";
import {
  AMALIA_URL,
  CONTACT_EMAIL,
  CONTACT_PATH,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  externalProps,
  REPORT_PATH,
} from "@/lib/site-links";

export const metadata: Metadata = {
  title: "Contact us | RisikoTek",
  description: "Contact RisikoTek about AMALIA, Investigation Galaxy, investigations, due diligence, training or a recovery-related matter.",
  alternates: { canonical: CONTACT_PATH },
};

const fields: Field[] = [
  { name: "name", label: "Full name", required: true, autoComplete: "name" },
  { name: "organisation", label: "Organisation", autoComplete: "organization" },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  {
    name: "topic",
    label: "What can we help with?",
    type: "select",
    required: true,
    full: true,
    options: [
      "AMALIA demonstration",
      "Investigation Galaxy capability demonstration",
      "Investigation or due diligence",
      "Asset tracing or recovery / Altix",
      "Training or briefing",
      "Partnership",
      "Other",
    ],
  },
  { name: "message", label: "Message", type: "textarea", required: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact us"
        title="Talk to RisikoTek."
        lead="Ask for a demonstration, discuss an investigation in confidence, or explore training and partnerships. A member of the team will reply."
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <div className="kicker">Direct contact</div>
            <h2 style={{ fontSize: "clamp(2rem,3.4vw,3rem)" }}>Reach the team.</h2>
            <div className="contact-details">
              <div>
                <strong>Email</strong>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
              <div>
                <strong>Phone</strong>
                <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
              </div>
              <div>
                <strong>Headquarters</strong>
                <span>RisikoTek Pte. Ltd., Singapore</span>
              </div>
              <div>
                <strong>AMALIA platform</strong>
                <a href={AMALIA_URL} {...externalProps}>
                  risiko.ai
                </a>
              </div>
            </div>
            <div className="notice" style={{ marginTop: 28 }}>
              <strong>Reporting suspected wrongdoing?</strong>
              <p>
                Use the <Link href={REPORT_PATH} style={{ color: "var(--rt-blue)", fontWeight: 800 }}>Report a Crime</Link> page
                instead, so your report reaches the right people.
              </p>
            </div>
          </div>
          <div>
            <div className="kicker">Send a message</div>
            <h2 style={{ fontSize: "clamp(2rem,3.4vw,3rem)" }}>Tell us about your request.</h2>
            <MailForm
              id="contact"
              subject="Website enquiry"
              fields={fields}
              submitLabel="Prepare email"
              note={`This form opens your email app with the message addressed to ${CONTACT_EMAIL}. Nothing is sent until you press send there.`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
