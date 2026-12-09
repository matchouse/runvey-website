import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { PiEnvelopeSimpleFill } from "react-icons/pi";
import home from "../home.module.css";
import s from "../sections.module.css";
import { GitHubIcon } from "../brand";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { PageHero } from "../page-hero";
import { EARLY_ACCESS_URL, GITHUB_URL } from "../site-links";
import base from "../early-access/waitlist.module.css";
import styles from "./sponsor.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Sponsor",
  description:
    "Runvey is open source and free to self-host, forever. Sponsor the project on GitHub, or email us about company sponsorship.",
  path: "/sponsor",
});

const GITHUB_SPONSORS_URL = "https://github.com/sponsors/matchouse";
const SPONSOR_EMAIL = "sponsors@runvey.io";

const funds = [
  "Full-time work on Runvey, not a side project",
  "Security reviews of the agent and control plane",
  "Keeping self-hosting free, forever",
  "Docs, examples, and community support",
];

export default function SponsorPage() {
  return (
    <div className={`${home.page} ${s.root}`}>
      <a className={home.skipLink} href="#main-content">
        Skip to content
      </a>
      <SiteHeader githubUrl={GITHUB_URL} earlyAccessUrl={EARLY_ACCESS_URL} />

      <main id="main-content">
        <PageHero kicker="Sponsor · Open source · AGPL-3.0" title="Help us build" muted="Runvey in the open.">
          Runvey is open source and free to self-host, forever. Sponsorship lets us spend our time building it,
          and keeps it independent.
        </PageHero>

        <div className={base.main}>
          <section className={base.copy}>
            <p className={base.listTitle}>Your support goes to</p>
            <ul className={base.perks}>
              {funds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={`${base.formPanel} ${styles.options}`} aria-label="Ways to sponsor">
            <div className={styles.option}>
              <small>For individuals</small>
              <h2>GitHub Sponsors</h2>
              <p>Monthly or one-time support, billed through your GitHub account.</p>
              <a
                className={`${base.submit} ${styles.button}`}
                href={GITHUB_SPONSORS_URL}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon /> Sponsor on GitHub <ArrowRight />
              </a>
            </div>

            <div className={styles.option}>
              <small>For companies</small>
              <h2>Talk to us</h2>
              <p>Invoiced sponsorship for teams that want to back Runvey. Tell us what you need.</p>
              <a className={styles.mailLink} href={`mailto:${SPONSOR_EMAIL}`}>
                <PiEnvelopeSimpleFill /> {SPONSOR_EMAIL}
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
