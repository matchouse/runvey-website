"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Brand, GitHubIcon } from "./brand";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";
import s from "./site-header.module.css";

/* Fixed, full-width bar. While it sits over the blue hero it is transparent
   with white text; once the page scrolls it becomes a solid bar in the page's
   own theme. No transition: it switches state, it doesn't animate. */

const LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/docs", label: "Docs" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/sponsor", label: "Sponsor" },
];

export function SiteHeader({ githubUrl, earlyAccessUrl }: { githubUrl: string; earlyAccessUrl: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={s.header} data-tone={scrolled ? "solid" : "blue"}>
      <div className={s.inner}>
        <div className={s.left}>
          <Brand />
          <nav className={s.links} aria-label="Main navigation">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={s.right}>
          <a className={s.github} href={githubUrl} target="_blank" rel="noreferrer">
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <span className={s.theme}>
            <ThemeToggle />
          </span>
          <Link className={s.cta} href={earlyAccessUrl}>
            Get started <ArrowRight />
          </Link>
          <MobileMenu githubUrl={githubUrl} earlyAccessUrl={earlyAccessUrl} />
        </div>
      </div>
    </header>
  );
}
