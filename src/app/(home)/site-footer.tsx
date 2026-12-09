import Link from "next/link";
import { Brand } from "./brand";
import { MatchouseLogo } from "./matchouse-logo";
import { EARLY_ACCESS_URL, GITHUB_URL } from "./site-links";
import s from "./sections.module.css";

/* Site-wide footer. Styles live in sections.module.css and read the tokens
   on .root, so render it inside an element with s.root. Section links are
   absolute (/#product) so they work from every page. */
export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={`${s.inner} ${s.footerTop}`}>
        <div className={s.footerBrand}>
          <Brand />
          <p>The open-source path from code to cloud.</p>
        </div>
        <nav className={s.footerCols} aria-label="Footer">
          <div>
            <strong>Product</strong>
            <Link href="/#product">Platform</Link>
            <Link href="/#workflow">How it works</Link>
            <Link href="/#security">Security</Link>
            <Link href="/docs">Docs</Link>
          </div>
          <div>
            <strong>Project</strong>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <Link href="/roadmap">Roadmap</Link>
            <Link href="/sponsor">Sponsor</Link>
            <Link href={EARLY_ACCESS_URL}>Early access</Link>
          </div>
          <div>
            <strong>Legal</strong>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </nav>
      </div>
      <div className={`${s.inner} ${s.footerBottom}`}>
        <span>© Runvey · AGPL-3.0</span>
        <a className={s.footerMaker} href="https://matchouse.com" target="_blank" rel="noreferrer">
          A project by <MatchouseLogo className={s.matchouseLogo} />
        </a>
        <span className={s.footerStatus}>
          <i /> In development · Early access 2027
        </span>
      </div>
    </footer>
  );
}
