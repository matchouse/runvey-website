"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  PiPlusCircleFill,
  PiPulseFill,
  PiRocketLaunchFill,
  PiSquaresFourFill,
  PiWrenchFill,
} from "react-icons/pi";
import type { IconType } from "react-icons";
import { GitHubIcon } from "./brand";
import { HeroDots } from "./hero-dots";
import projectsShot from "@/assets/hero/projects.png";
import overviewShot from "@/assets/hero/overview.png";
import deploymentsShot from "@/assets/hero/deployments.png";
import fixesShot from "@/assets/hero/fixes.png";
import newShot from "@/assets/hero/new.png";
import s from "./hero.module.css";

/* Homepage hero: a plain dark panel with a rounded bottom, a two-tone
   headline, white + outline pills, and tabs that swap screenshots of the real
   Runvey console (runvey/ui, with its sample data) inside a frame.
   No entrance animation. In the top corner, the flowing halftone dot cloud
   from Bloc's Help Centre (hero-dots.tsx), in white; the panel keeps its
   colour. */

type Tab = {
  id: string;
  label: string;
  icon: IconType;
  shot: StaticImageData;
  alt: string;
};

const TABS: Tab[] = [
  {
    id: "projects",
    label: "Projects",
    icon: PiSquaresFourFill,
    shot: projectsShot,
    alt: "The Runvey projects page: a grid of projects with traffic, services, servers and deploy status",
  },
  {
    id: "overview",
    label: "Overview",
    icon: PiPulseFill,
    shot: overviewShot,
    alt: "A Runvey project overview with traffic, servers, backups, recent changes and services",
  },
  {
    id: "deployments",
    label: "Deployments",
    icon: PiRocketLaunchFill,
    shot: deploymentsShot,
    alt: "The Runvey deployments list, where each deploy is a release you can roll back to",
  },
  {
    id: "fixes",
    label: "Fixes",
    icon: PiWrenchFill,
    shot: fixesShot,
    alt: "Runvey's Needs attention list, explaining each problem and offering a fix",
  },
  {
    id: "new",
    label: "New project",
    icon: PiPlusCircleFill,
    shot: newShot,
    alt: "Creating a new Runvey project from a Git repository or a database template",
  },
];

export function Hero({ githubUrl, earlyAccessUrl }: { githubUrl: string; earlyAccessUrl: string }) {
  const [tab, setTab] = useState(TABS[0].id);
  // Screenshots that have been mounted (they then stay mounted, so switching
  // back is instant) and those that have finished loading.
  const [mounted, setMounted] = useState<Set<string>>(() => new Set([TABS[0].id]));
  const [loaded, setLoaded] = useState<Set<string>>(() => new Set());
  const reduced = useReducedMotion();
  const current = TABS.find((t) => t.id === tab)!;
  const isLoading = !loaded.has(tab);

  function select(id: string) {
    setTab(id);
    setMounted((m) => (m.has(id) ? m : new Set(m).add(id)));
  }

  function markLoaded(id: string) {
    setLoaded((l) => (l.has(id) ? l : new Set(l).add(id)));
    // Once the first screenshot is in, warm up the rest in the background.
    if (id === TABS[0].id) setMounted(new Set(TABS.map((t) => t.id)));
  }

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.panel}>
        <HeroDots className={s.shader} still={!!reduced} />
        <div className={s.copy}>
          <div>
            <Link className={s.eyebrow} href="/roadmap">
              <span className={s.eyebrowBadge}>In development</span>
              Early access opens in 2027
              <ArrowRight />
            </Link>
          </div>
          <h1 id="hero-title">
            Git push to production,
            <span>on any server you choose.</span>
          </h1>
          <p className={s.lede}>
            Runvey is an open-source platform for shipping apps from Git. Connect a repo, point it at a server, and
            every push is built, deployed and health-checked, without handing anyone your SSH keys.
          </p>
          <div className={s.actions}>
            <Link className={`${s.pill} ${s.pillWhite}`} href={earlyAccessUrl}>
              Get early access <ArrowRight />
            </Link>
            <a className={`${s.pill} ${s.pillGlass}`} href={githubUrl} target="_blank" rel="noreferrer">
              <GitHubIcon /> Star on GitHub
            </a>
          </div>

          <div className={s.tabsScroll}>
            <div role="tablist" aria-label="Product preview" className={s.tabs}>
              {TABS.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    id={`hero-tab-${t.id}`}
                    role="tab"
                    type="button"
                    aria-selected={t.id === tab}
                    aria-controls="hero-panel"
                    onClick={() => select(t.id)}
                    className={s.tab}
                  >
                    {t.id === tab && (
                      <motion.span
                        layoutId="hero-tab-indicator"
                        className={s.tabIndicator}
                        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <Icon />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={s.frameWrap}>
          <div className={s.frame} id="hero-panel" role="tabpanel" aria-labelledby={`hero-tab-${current.id}`}>
            <div className={s.frameInner} aria-busy={isLoading}>
              {TABS.filter((t) => mounted.has(t.id)).map((t) => {
                const active = t.id === tab;
                return (
                  <Image
                    key={t.id}
                    src={t.shot}
                    alt={active ? t.alt : ""}
                    aria-hidden={!active}
                    sizes="(max-width: 1148px) 100vw, 1100px"
                    priority={t.id === TABS[0].id}
                    loading="eager"
                    placeholder="blur"
                    onLoad={() => markLoaded(t.id)}
                    className={`${s.shot} ${active ? s.shotActive : ""}`}
                  />
                );
              })}
              <div className={`${s.loading} ${isLoading ? s.loadingOn : ""}`} aria-hidden>
                <span className={s.loadingBadge}>
                  <span className={s.spinner} />
                  Loading preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
