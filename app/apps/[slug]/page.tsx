import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Code2, icons, Layers, Play,
} from "lucide-react";
import { Closing, Header, SectionTitle } from "@/components/portfolio-ui";
import { TechIcon } from "@/components/tech-icon";
import { apps } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { StoreQr } from "./store-qr";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return apps.filter((app) => app.visible !== false).map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const app = apps.find((item) => item.slug === slug && item.visible !== false);
  return app ? pageMetadata(app.name, app.tagline ?? app.description, "/apps/" + slug) : {};
}

export default async function AppDetail({ params }: Props) {
  const { slug } = await params;
  const visibleApps = apps.filter((app) => app.visible !== false);
  const index = visibleApps.findIndex((app) => app.slug === slug);
  if (index < 0) notFound();
  const app = visibleApps[index];
  const detail = app.detail;
  const previous = visibleApps[index - 1];
  const next = visibleApps[index + 1];
  return (
    <>
      <Header />
      <main id="content" className="container detail-page app-detail-page" style={{ "--app-brand": app.brandColor } as CSSProperties}>
        <Link href="/#apps" className="back-link"><ArrowLeft size={16} /> Back to Apps</Link>
        <header className="detail-header">
          <div className="app-detail-icon">
            {app.icon ? <Image src={app.icon} alt="" width={56} height={56} /> : <Code2 size={28} />}
          </div>
          <span className="mono">{app.category} · {app.platform}</span>
          <h1>{app.name}</h1>
          <p>{app.tagline ?? app.description}</p>
          {app.playStoreUrl && <div className="hero-actions">
            <a className="button primary detail-action" href={app.playStoreUrl} target="_blank" rel="noopener noreferrer">
              <Play size={15} fill="currentColor" /> Get it on Google Play <ArrowUpRight size={15} />
            </a>
            <StoreQr url={app.playStoreUrl} />
          </div>}
        </header>
        {detail?.overview && <section className="section">
          <SectionTitle>Overview</SectionTitle>
          <p>{detail.overview}</p>
        </section>}
        {detail?.role?.text && <section className="section">
          <SectionTitle>My role</SectionTitle>
          {detail.role.short && <p className="app-role-title">{detail.role.short}</p>}
          <p>{detail.role.text}</p>
        </section>}
        {!!detail?.audience?.length && <section className="section">
          <SectionTitle>Who it serves</SectionTitle>
          <div className="tag-row">{detail.audience.map((item) => <span key={item}>{item}</span>)}</div>
          {detail.audienceDescriptions && <ul className="app-audience-details">
            {detail.audience.filter((item) => detail.audienceDescriptions?.[item]).map((item) =>
              <li key={item}><strong>{item}</strong> — {detail.audienceDescriptions?.[item]}</li>
            )}
          </ul>}
        </section>}
        {!!detail?.features?.length && <section className="section">
          <SectionTitle>Key features</SectionTitle>
          <div className="app-feature-grid">{detail.features.map((feature) => {
            const Icon = icons[feature.icon as keyof typeof icons] ?? Layers;
            return <article className="app-feature-card" key={feature.title}>
              <span className="app-feature-icon"><Icon size={17} aria-hidden="true" /></span>
              <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
            </article>;
          })}</div>
        </section>}
        {!!detail?.engineering?.length && <section className="section">
          <SectionTitle>Engineering highlights</SectionTitle>
          <ul className="app-engineering">{detail.engineering.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>}
        {!!detail?.techGroups?.some((group) => group.items.length) && <section className="section">
          <SectionTitle>Core technologies</SectionTitle>
          <div className="app-stack-list">{(detail.featuredTech ?? [...new Set(detail.techGroups.flatMap((group) => group.items))].slice(0, 6)).map((item) =>
            <span className="app-stack-item" key={item}>
              <span className="app-stack-icon"><TechIcon name={item} size={17} /></span>{item}
            </span>
          )}</div>
          <details className="app-stack-details">
            <summary>Full technology stack</summary>
            <dl>{detail.techGroups.filter((group) => group.items.length).map((group) =>
              <div key={group.label}><dt>{group.label}</dt><dd>{group.items.join(" · ")}</dd></div>
            )}</dl>
          </details>
        </section>}
        {(previous || next) && <nav className="detail-pagination" aria-label="App navigation">
          {previous && <Link href={"/apps/" + previous.slug}><ArrowLeft size={16} /> <span>Previous · {previous.name}</span></Link>}
          {next && <Link href={"/apps/" + next.slug}><span>Next · {next.name}</span> <ArrowRight size={16} /></Link>}
        </nav>}
        <Closing />
      </main>
    </>
  );
}
