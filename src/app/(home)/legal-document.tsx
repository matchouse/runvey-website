import Link from 'next/link';
import { Mail, ShieldCheck } from 'lucide-react';
import styles from './legal.module.css';
import home from './home.module.css';
import s from './sections.module.css';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { PageHero } from './page-hero';
import { EARLY_ACCESS_URL, GITHUB_URL } from './site-links';

export type LegalSection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

type LegalDocumentProps = {
  kind: 'terms' | 'privacy';
  title: string;
  eyebrow: string;
  description: string;
  sections: LegalSection[];
  lastUpdated?: string;
};

export const EFFECTIVE_DATE = '8 September 2026';
export const RUNVEY_REPOSITORY = 'https://github.com/matchouse/runvey';
export const LEGAL_EMAIL = 'legal@runvey.io';

export function Paragraph({ children }: { children: React.ReactNode }) {
  return <p className={styles.paragraph}>{children}</p>;
}

export function Subheading({ children }: { children: React.ReactNode }) {
  return <h3 className={styles.subheading}>{children}</h3>;
}

export function BulletList({ children }: { children: React.ReactNode }) {
  return <ul className={styles.bulletList}>{children}</ul>;
}

export function Note({ children }: { children: React.ReactNode }) {
  return <div className={styles.note}>{children}</div>;
}

export function LegalDocument({ kind, title, eyebrow, description, sections, lastUpdated = EFFECTIVE_DATE }: LegalDocumentProps) {
  // Two-tone headline like every other page: "Privacy" / "Policy", "Terms of" / "Service".
  const words = title.split(' ');
  const muted = words.pop() ?? '';

  return (
    <div className={`${home.page} ${s.root} ${styles.page}`}>
      <a className={home.skipLink} href="#main-content">
        Skip to content
      </a>
      <SiteHeader githubUrl={GITHUB_URL} earlyAccessUrl={EARLY_ACCESS_URL} />

      <PageHero
        kicker={`Legal · ${eyebrow}`}
        title={words.join(' ')}
        muted={muted}
        extra={
          <div className={styles.meta}>
            <span><small>Effective date</small>{EFFECTIVE_DATE}</span>
            <span><small>Last updated</small>{lastUpdated}</span>
            <span><small>Sections</small>{sections.length}</span>
          </div>
        }
      >
        {description}
      </PageHero>

      <div className={styles.legalTabs}>
        <div>
          <Link className={kind === 'terms' ? styles.activeTab : ''} href="/terms">Terms</Link>
          <Link className={kind === 'privacy' ? styles.activeTab : ''} href="/privacy">Privacy</Link>
        </div>
      </div>

      <main id="main-content" className={styles.layout}>
        <aside className={styles.sidebar}>
          <p>Contents</p>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}><a href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a></li>
            ))}
          </ol>
        </aside>

        <article className={styles.document}>
          <div className={styles.summary}>
            <ShieldCheck />
            <p>This document is written for Runvey’s website, documentation, open-source project, and related services. It does not replace rights or obligations that cannot legally be excluded.</p>
          </div>

          {sections.map((section, index) => (
            <section id={section.id} className={styles.section} key={section.id}>
              <div className={styles.sectionNumber}>{String(index + 1).padStart(2, '0')}</div>
              <div><h2>{section.title}</h2>{section.content}</div>
            </section>
          ))}

          <div className={styles.contactCard}>
            <div><small>Questions about this document?</small><strong>Contact the Runvey legal team</strong></div>
            <a href={`mailto:${LEGAL_EMAIL}`}><Mail /> {LEGAL_EMAIL}</a>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
