import Link from "next/link";
import { AMALIA_URL, externalProps, GALAXY_PATH, NEWS_URL, primaryNav } from "@/lib/site-links";

const byLabel = (label: string) => primaryNav.find((l) => l.label === label)!.href;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <img src="/assets/img/risiko-logo-official.png" alt="RisikoTek" width={132} height={52} />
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
            <a href={NEWS_URL}>News and Events</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={byLabel("Contact us")}>Contact us</a>
            <a href={byLabel("Report a Crime")}>Report a Crime</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© RisikoTek. Financial Crime Intelligence.</span>
          <span>Brand system derived from the RisikoTek Brand Guidelines.</span>
        </div>
      </div>
    </footer>
  );
}
