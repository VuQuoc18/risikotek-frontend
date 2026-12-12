import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/page-hero";
import { ABOUT_PATH, CONTACT_PATH, NEWS_PATH, SOLUTIONS_PATH } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "About Us | RisikoTek",
  description:
    "RisikoTek is a Singapore-based RegTech and FinTech company founded in 2018 to combat financial crime through data intelligence, investigation software and expert services.",
  alternates: { canonical: ABOUT_PATH },
};

const facts = [
  { title: "2018", text: "Founded in Singapore to combat financial crime through data intelligence." },
  { title: "50+", text: "Blue-chip clients worked with worldwide." },
  { title: "30+ people", text: "An international team of more than 15 nationalities." },
  { title: "20+ languages", text: "Analysis across major business languages, dialects and scripts." },
];

const strengths = [
  {
    num: "DATA",
    title: "Global data access",
    text: "Access to more than 20 global, paywalled databases with over five billion records, including trade data, real estate, vessels and aircraft.",
  },
  {
    num: "METHOD",
    title: "Hybrid AI and human intelligence",
    text: "Proprietary software and red-flag libraries combined with investigator judgment and human-in-the-loop review.",
  },
  {
    num: "LANGUAGE",
    title: "Multilingual, multicultural teams",
    text: "Coverage including English, Chinese, Russian, Spanish, German, Indian languages, Filipino and Vietnamese.",
  },
  {
    num: "STACK",
    title: "A full investigative toolkit",
    text: "From satellite imagery to social-media de-anonymisation, crypto tracing and trade-data analytics.",
  },
  {
    num: "REGULATION",
    title: "Regulatory and forensic depth",
    text: "Global banking and compliance regulation, AML and fraud typology development, and crypto and blockchain regulation.",
  },
  {
    num: "PARTNERS",
    title: "On-the-ground reach",
    text: "Strategic partnerships with investigative teams on the ground, extending desk research into the field.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About RisikoTek"
        title="Financial crime intelligence. Knowing what to look for."
        lead="RisikoTek is a Singapore-based RegTech and FinTech company that combines investigation software with practitioner expertise to help institutions find, understand and act on financial crime."
      />

      <section className="section">
        <div className="container">
          <SectionHead
            kicker="Who we are"
            title="Experts in investigation, anti-financial crime and background intelligence."
            text="Founded in 2018, RisikoTek builds technology for real-world financial crime work. Its flagship platform AMALIA streamlines investigations into fraud, money laundering, sanctions evasion and illicit trade. Paired with complementary tools and deep investigative services, RisikoTek serves financial institutions, law firms, regulators and corporates across Asia, Europe and beyond."
          />
          <div className="proof-strip" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
            {facts.map((f) => (
              <div key={f.title} className="proof">
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHead
            kicker="Leadership"
            title="Led by practitioners."
            text="RisikoTek is led by people who have spent their careers inside financial services and investigations, bringing more than 25 years of experience in global financial investigation."
          />
          <div className="person-grid">
            <div className="person">
              <span className="role">Chief Executive Officer</span>
              <h3>Elke Biechele</h3>
              <p>
                Award-winning career banker with over 25 years in financial services, technology prize holder for
                AI-enabled data-analytics software, and serial entrepreneur. CEO of RisikoTek since 2018.
              </p>
            </div>
            <div className="person">
              <span className="role">Managing Director &amp; Partner, Europe</span>
              <h3>Prof. Dr. Jochen Vogel</h3>
              <p>Leads RisikoTek&apos;s European team alongside Elke Biechele.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            kicker="What sets us apart"
            title="A defensible combination of data, tools and people."
            text="RisikoTek's edge comes from owning the full investigative workflow: data access, analytical software, typology know-how and experienced investigators."
          />
          <div className="module-grid">
            {strengths.map((s) => (
              <div key={s.title} className="module">
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blue">
        <div className="container">
          <SectionHead
            kicker="Why it matters"
            title="A force multiplier for justice and compliance."
            text="Compliance costs keep rising while efficiency stays low, and high-value litigation and enforcement need a credible, data-driven backbone. RisikoTek helps teams across risk, law and finance make faster, more confident decisions."
          />
          <div className="actions">
            <Link className="btn btn-light" href={SOLUTIONS_PATH}>
              Explore our solutions
            </Link>
            <Link className="btn btn-ghost-light" href={`${NEWS_PATH}#recognition`}>
              See recognition
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Work with RisikoTek."
        text="Talk to us about an investigation, a screening programme, training for your team or a partnership."
      >
        <Link className="btn btn-light" href={CONTACT_PATH}>
          Contact us
        </Link>
      </CtaBand>
    </>
  );
}
