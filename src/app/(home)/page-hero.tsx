import s from "./page-hero.module.css";

/* Title panel for inner pages: the same dark, rounded-bottom panel as the
   homepage hero (it stays dark in both themes), with a blue eyebrow, a
   two-tone headline and a lede. Sits under the fixed SiteHeader, which is
   transparent with white text over it. */
export function PageHero({
  kicker,
  title,
  muted,
  children,
  extra,
}: {
  kicker: React.ReactNode;
  title: string;
  muted: string;
  children?: React.ReactNode;
  extra?: React.ReactNode;
}) {
  return (
    <section className={s.hero}>
      <div className={s.copy}>
        <p className={s.kicker}>{kicker}</p>
        <h1>
          {title} <span>{muted}</span>
        </h1>
        {children && <p className={s.lede}>{children}</p>}
        {extra}
      </div>
    </section>
  );
}
