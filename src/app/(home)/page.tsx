import type { Metadata } from "next";
import { pageMetadata, siteDescription, siteUrl } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Check, GitBranch, KeyRound, Lock, Plus, Server, X } from "lucide-react";
import {
  SiDjango,
  SiDocker,
  SiGo,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRedis,
  SiRubyonrails,
  SiRust,
} from "react-icons/si";
import home from "./home.module.css";
import s from "./sections.module.css";
import { Hero } from "./hero";
import { SiteHeader } from "./site-header";
import { Brand, GitHubIcon } from "./brand";
import { MatchouseLogo } from "./matchouse-logo";

export const metadata: Metadata = pageMetadata({
  description:
    "Runvey is the open-source platform for shipping applications on your own infrastructure.",
  path: "/",
});

const GITHUB_URL = "https://github.com/matchouse/runvey";
// Runvey is pre-launch: every "get started" style CTA leads to the early access page.
const EARLY_ACCESS_URL = "/early-access";

const faqs = [
  {
    q: "When does Runvey launch?",
    a: "Early 2027. We'll start with a private early access, and invites go out by email to people who have applied.",
  },
  {
    q: "Is Runvey free?",
    a: "Self-hosting Runvey is free, forever. A managed cloud will follow once v1 is stable, for teams that would rather not run it themselves.",
  },
  {
    q: "Is it open source?",
    a: "Yes. Runvey is licensed under AGPL-3.0, and the code is developed in the open on GitHub.",
  },
  {
    q: "How is Runvey different from Coolify, Dokku, or Kamal?",
    a: "Security comes first: your servers only make outbound connections, and new deployments need a passkey. It's also built to be approachable for less technical users. Set up each app once, and Runvey takes care of deployments and scaling from there.",
  },
  {
    q: "What do early access users get?",
    a: "First access to Runvey, a say in the roadmap, an early access discount, and priority support.",
  },
];

const stack = [
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiPython, name: "Python" },
  { icon: SiDjango, name: "Django" },
  { icon: SiGo, name: "Go" },
  { icon: SiRust, name: "Rust" },
  { icon: SiRubyonrails, name: "Rails" },
  { icon: SiPhp, name: "PHP" },
  { icon: SiLaravel, name: "Laravel" },
  { icon: SiDocker, name: "Docker" },
  { icon: SiPostgresql, name: "Postgres" },
  { icon: SiRedis, name: "Redis" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Runvey",
      url: siteUrl,
      logo: `${siteUrl}/brand/runvey-icon.png`,
      sameAs: [GITHUB_URL],
      parentOrganization: { "@type": "Organization", name: "Matchouse", url: "https://matchouse.com" },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Runvey",
      url: siteUrl,
      description: siteDescription,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

function Kicker({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className={s.kicker}>
      <span>{index}</span>
      {children}
    </div>
  );
}

function Heading({
  index,
  kicker,
  title,
  muted,
  children,
  center = false,
}: {
  index: string;
  kicker: string;
  title: string;
  muted: string;
  children?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={s.heading} data-center={center || undefined}>
      <Kicker index={index}>{kicker}</Kicker>
      <h2>
        {title} <span>{muted}</span>
      </h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className={`${home.page} ${s.root}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className={home.skipLink} href="#main-content">
        Skip to content
      </a>

      <main id="main-content">
        <SiteHeader githubUrl={GITHUB_URL} earlyAccessUrl={EARLY_ACCESS_URL} />

        <Hero githubUrl={GITHUB_URL} earlyAccessUrl={EARLY_ACCESS_URL} />

        {/* ── Stack strip ─────────────────────────────────────────────── */}
        <section className={s.stack} aria-label="Stacks Runvey is designed for">
          <div className={s.inner}>
            <p className={s.stackLabel}>Designed for anything that builds into a container</p>
            <ul className={s.stackList}>
              {stack.map(({ icon: Icon, name }) => (
                <li key={name}>
                  <Icon aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 01 Platform ─────────────────────────────────────────────── */}
        <section className={s.section} id="product">
          <div className={s.inner}>
            <Heading index="01" kicker="Platform" title="Focus on the product." muted="Not the pipeline.">
              Runvey handles the repetitive infrastructure work, so your team can stay focused on the product.
            </Heading>

            <div className={s.bento}>
              <article className={`${s.card} ${s.cardWide}`}>
                <div className={s.cardText}>
                  <h3>Deploy from Git</h3>
                  <p>Connect a repository and turn every push into a traceable release.</p>
                </div>
                <div className={s.mock} aria-hidden="true">
                  <div className={s.mockHead}>
                    <span>acme/api</span>
                    <span>releases</span>
                  </div>
                  {[
                    ["7f3c2a1", "fix: retry webhook on 502", "maya", "2m", "live"],
                    ["c41e9d0", "feat: export invoices as CSV", "sam", "1h", "previous"],
                    ["3e91b0d", "chore: bump node to 22", "maya", "3h", "previous"],
                    ["a09f7e4", "fix: cache headers on /assets", "lee", "1d", "previous"],
                  ].map(([sha, msg, who, when, state]) => (
                    <div className={s.release} key={sha} data-state={state}>
                      <i />
                      <code>{sha}</code>
                      <span className={s.releaseMsg}>{msg}</span>
                      <span className={s.releaseMeta}>
                        {who} · {when}
                      </span>
                      <em>{state === "live" ? "Live" : "Rollback"}</em>
                    </div>
                  ))}
                </div>
              </article>

              <article className={s.card}>
                <div className={s.cardText}>
                  <h3>Bring your stack</h3>
                  <p>Ship the services your application needs without reshaping how they work.</p>
                </div>
                <div className={s.mock} aria-hidden="true">
                  <div className={s.mockHead}>
                    <span>detected</span>
                  </div>
                  <dl className={s.kv}>
                    <div>
                      <dt>runtime</dt>
                      <dd>node 22</dd>
                    </div>
                    <div>
                      <dt>build</dt>
                      <dd>Dockerfile</dd>
                    </div>
                    <div>
                      <dt>port</dt>
                      <dd>3000</dd>
                    </div>
                    <div>
                      <dt>services</dt>
                      <dd>postgres, redis</dd>
                    </div>
                  </dl>
                </div>
              </article>

              <article className={s.card}>
                <div className={s.cardText}>
                  <h3>See what is happening</h3>
                  <p>Follow builds, releases, and runtime events from one clear control plane.</p>
                </div>
                <div className={`${s.mock} ${s.logs}`} aria-hidden="true">
                  <p>
                    <span>09:41:02</span> build&nbsp;&nbsp;image ready in 38.2s
                  </p>
                  <p>
                    <span>09:41:09</span> deploy rollout 2/2 prod-eu-1
                  </p>
                  <p>
                    <span>09:41:10</span> health GET /healthz 200
                  </p>
                  <p>
                    <span>09:41:10</span> <b>live</b>&nbsp;&nbsp;&nbsp;7f3c2a1 serving traffic
                  </p>
                  <p>
                    <span>09:44:51</span> app&nbsp;&nbsp;&nbsp;&nbsp;POST /webhooks 200 18ms
                  </p>
                </div>
              </article>

              <article className={`${s.card} ${s.cardWide}`}>
                <div className={s.cardText}>
                  <h3>Your cloud stays yours</h3>
                  <p>Keep applications and data on infrastructure you control, with Runvey as the flight deck.</p>
                </div>
                <div className={s.mock} aria-hidden="true">
                  <div className={s.mockHead}>
                    <span>servers</span>
                    <span>3 connected</span>
                  </div>
                  {[
                    ["Hetzner", "fsn1", "2 services"],
                    ["AWS", "eu-west-1", "3 services"],
                    ["Your server", "10.0.4.12", "1 service"],
                  ].map(([name, where, count]) => (
                    <div className={s.server} key={name}>
                      <i />
                      <strong>{name}</strong>
                      <code>{where}</code>
                      <span>{count}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── 02 How it works ─────────────────────────────────────────── */}
        <section className={s.section} id="workflow">
          <div className={s.inner}>
            <Heading index="02" kicker="How it works" title="Set up once." muted="Then just push.">
              Connect a repository, choose where it runs, and every push after that becomes a release.
            </Heading>

            <ol className={s.timeline}>
              {[
                {
                  title: "Connect your repository",
                  body: "Point Runvey at the code you already have. Your Git workflow stays the same.",
                  icon: <GitBranch />,
                  code: "github.com/acme/api",
                  tag: "main",
                },
                {
                  title: "Choose where it runs",
                  body: "Add environment variables and domains, and pick the server or cloud that runs the service.",
                  icon: <Server />,
                  code: "prod-eu-1",
                  tag: "api.acme.dev",
                },
                {
                  title: "Push to deploy",
                  body: "Runvey builds and releases each push, and shows every step as it happens.",
                  icon: <span className={s.prompt}>$</span>,
                  code: "git push origin main",
                  tag: "live",
                },
              ].map((step, i) => (
                <li key={step.title}>
                  <span className={s.timelineDot}>{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <div className={s.cmd} aria-hidden="true">
                    {step.icon}
                    <code>{step.code}</code>
                    <em data-live={step.tag === "live" || undefined}>{step.tag}</em>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 03 Security ─────────────────────────────────────────────── */}
        <section className={`${s.section} ${s.band}`} id="security">
          <div className={`${s.inner} ${s.split}`}>
            <div>
              <Heading
                index="03"
                kicker="Security by design"
                title="Your servers stay closed."
                muted="Even to the control plane."
              >
                The Runvey agent on each server connects out to the control plane. Nothing connects in: no SSH keys
                and no open ports, so a compromised control plane has no direct path to your machines.
              </Heading>
              <ul className={s.points}>
                <li>
                  <strong>Outbound-only agent</strong>
                  Servers open no inbound ports. The agent calls the control plane, never the other way round.
                </li>
                <li>
                  <strong>Passkey-protected deploys</strong>
                  Running a new container requires a passkey, so a stolen session or a breached control plane
                  can&apos;t start one.
                </li>
                <li>
                  <strong>Automation that keeps working</strong>
                  Pushes to a connected branch deploy without extra prompts, so CI keeps flowing. Your Git provider
                  stays the source of truth.
                </li>
              </ul>
            </div>

            <div className={s.diagram} aria-hidden="true">
              <div className={s.node}>
                <Lock />
                <span>
                  <b>Control plane</b>
                  <small>runvey</small>
                </span>
              </div>

              <div className={s.wires}>
                <div className={s.wire} data-ok>
                  <span>outbound · wss</span>
                  <i />
                  <Check />
                </div>
                <div className={s.wire}>
                  <span>inbound · ssh</span>
                  <i />
                  <X />
                </div>
              </div>

              <div className={s.node}>
                <Server />
                <span>
                  <b>prod-eu-1</b>
                  <small>runvey-agent · no open ports</small>
                </span>
              </div>

              <div className={s.diagramRows}>
                <div>
                  <GitBranch />
                  <span>Git update to an existing service</span>
                  <em data-ok>auto-deploys</em>
                </div>
                <div>
                  <KeyRound />
                  <span>New container on a server</span>
                  <em>needs passkey</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 Open source ──────────────────────────────────────────── */}
        <section className={s.section}>
          <div className={s.inner}>
            <Heading
              index="04"
              kicker="Built in the open"
              title="Infrastructure should"
              muted="not require blind trust."
              center
            >
              Read the code. Run it yourself. Shape what comes next. Runvey is an open platform built with its users,
              not behind closed doors.
            </Heading>

            <dl className={s.facts}>
              <div>
                <dt>License</dt>
                <dd>AGPL-3.0</dd>
              </div>
              <div>
                <dt>Repository</dt>
                <dd>matchouse/runvey</dd>
              </div>
              <div>
                <dt>Self-hosting</dt>
                <dd>Free, forever</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>In development</dd>
              </div>
            </dl>

            <div className={s.openActions}>
              <a className={`${s.btn} ${s.btnPrimary}`} href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GitHubIcon /> Explore on GitHub
              </a>
              <code className={s.clone}>
                <span>$</span> git clone https://github.com/matchouse/runvey
              </code>
            </div>
          </div>
        </section>

        {/* ── 05 FAQ ──────────────────────────────────────────────────── */}
        <section className={s.section} id="faq">
          <div className={`${s.inner} ${s.faq}`}>
            <Heading index="05" kicker="FAQ" title="Good questions." muted="Straight answers." />
            <div className={s.faqList}>
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <Plus aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ───────────────────────────────────────────────── */}
        <section className={s.final} id="get-started">
          <div className={`${s.inner} ${s.finalInner}`}>
            <h2>
              Ready when <span>your code is.</span>
            </h2>
            <div>
              <p>Bring the repository. Keep the infrastructure. Let Runvey handle the path between them.</p>
              <div className={s.finalActions}>
                <Link className={`${s.btn} ${s.btnWhite}`} href={EARLY_ACCESS_URL}>
                  Get early access <ArrowRight />
                </Link>
                <a className={`${s.btn} ${s.btnGhost}`} href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <GitHubIcon /> Star on GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.inner} ${s.footerTop}`}>
          <div className={s.footerBrand}>
            <Brand />
            <p>The open-source path from code to cloud.</p>
          </div>
          <nav className={s.footerCols} aria-label="Footer">
            <div>
              <strong>Product</strong>
              <a href="#product">Platform</a>
              <a href="#workflow">How it works</a>
              <a href="#security">Security</a>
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
    </div>
  );
}
