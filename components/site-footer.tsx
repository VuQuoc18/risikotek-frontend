import Link from "next/link";
import {
  AMALIA_URL,
  asset,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  externalProps,
  GALAXY_PATH,
  primaryNav,
} from "@/lib/site-links";

const byLabel = (label: string) => primaryNav.find((l) => l.label === label)!.href;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <img src={asset("/assets/img/risiko-logo-official.png")} alt="RisikoTek" width={132} height={52} />
            </div>
            <p>
              Financial Crime Intelligence
              <br />
              <strong>Knowing what to look for.</strong>
            </p>
          </div>
          <div>
            <h4>Navigation</h4>
            {["Home", "Solutions", "Case work", "About Us"].map((label) => (
              <Link key={label} href={byLabel(label)}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Intelligence</h4>
            <a href={AMALIA_URL} {...externalProps}>
              AMALIA
            </a>
            <Link href={GALAXY_PATH}>Investigation Galaxy</Link>
            <Link href={byLabel("News and Events")}>News and Events</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <Link href={byLabel("Contact us")}>Contact us</Link>
            <Link href={byLabel("Report a Crime")}>Report a Crime</Link>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© RisikoTek Pte. Ltd. Singapore.</span>
          <span>Financial Crime Intelligence · Knowing what to look for.</span>
        </div>
      </div>
    </footer>
  );
}
