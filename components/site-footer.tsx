import { CmsLink, type LinkData } from "@/components/cms-link";
import { asset } from "@/lib/site-links";

export type FooterColumn = { heading: string; links?: (LinkData & { id?: string | null })[] | null; id?: string | null };

export function SiteFooter({
  tagline,
  taglineStrong,
  columns,
  bottomLeft,
  bottomRight,
}: {
  tagline?: string | null;
  taglineStrong?: string | null;
  columns: FooterColumn[];
  bottomLeft?: string | null;
  bottomRight?: string | null;
}) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <img src={asset("/assets/img/risiko-logo-official.png")} alt="RisikoTek" width={132} height={52} />
            </div>
            <p>
              {tagline}
              {taglineStrong && (
                <>
                  <br />
                  <strong>{taglineStrong}</strong>
                </>
              )}
            </p>
          </div>
          {columns.map((col, i) => (
            <div key={col.id ?? i}>
              <h4>{col.heading}</h4>
              {col.links?.map((l, j) => (
                <CmsLink key={l.id ?? j} href={l.href} newTab={l.newTab}>
                  {l.label}
                </CmsLink>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>{bottomLeft}</span>
          <span>{bottomRight}</span>
        </div>
      </div>
    </footer>
  );
}
