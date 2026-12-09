import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import home from "../home.module.css";
import s from "../sections.module.css";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { PageHero } from "../page-hero";
import { EARLY_ACCESS_URL, GITHUB_URL } from "../site-links";
import { WaitlistForm } from "./waitlist-form";
import styles from "./waitlist.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Get early access",
  description:
    "Request early access to Runvey. Private early access opens in early 2027, and invites go out by email.",
  path: "/early-access",
});

const perks = [
  "First access when private early access opens",
  "A say in what we build next",
  "An early access discount",
  "Priority support",
];

export default function WaitlistPage() {
  return (
    <div className={`${home.page} ${s.root}`}>
      <a className={home.skipLink} href="#main-content">
        Skip to content
      </a>
      <SiteHeader githubUrl={GITHUB_URL} earlyAccessUrl={EARLY_ACCESS_URL} />

      <main id="main-content">
        <PageHero kicker="Early access · Launching early 2027" title="Be first on" muted="the Runvey.">
          Runvey is still being built. Leave your name and email, and we&apos;ll send you an invite when
          private early access opens.
        </PageHero>

        <div className={styles.main}>
          <section className={styles.copy}>
            <p className={styles.listTitle}>What you get</p>
            <ul className={styles.perks}>
              {perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </section>

          <section className={styles.formPanel} aria-label="Request early access">
            <WaitlistForm />
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
