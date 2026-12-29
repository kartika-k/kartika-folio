import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Header, Closing, SectionTitle } from "@/components/portfolio-ui";
import { TechIcon } from "@/components/tech-icon";
import { projects } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata(p.title, p.description, "/projects/" + p.slug);
}
export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const prev = projects[index - 1],
    next = projects[index + 1];
  return (
    <>
      <Header />
      <main id="content" className="container detail-page">
        <Link href="/#projects" className="back-link">
          <ArrowLeft size={16} /> Back to Projects
        </Link>
        <header className="detail-header">
          <span className="mono">{p.period}</span>
          <h1>{p.title}</h1>
          <p>{p.description}</p>
          <div className="hero-actions">
            {p.githubUrl && (
              <a
                className="button secondary detail-action"
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub size={17} /> View Source <ArrowUpRight size={16} />
              </a>
            )}
            {p.liveUrl && (
              <a
                className="button primary detail-action"
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Link2 size={16} /> Live Demo <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </header>
        {!!p.about.length && (
          <section className="section">
            <SectionTitle>About</SectionTitle>
            {p.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
        )}
        {!!p.features.length && (
          <section className="section">
            <SectionTitle>Key Features</SectionTitle>
            <ul className="detail-features">
              {p.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {!!p.tech.length && (
          <section className="section">
            <SectionTitle>Tech Used</SectionTitle>
            <div className="tag-row">
              {p.tech.map((t) => (
                <span key={t}>
                  <TechIcon name={t} /> {t}
                </span>
              ))}
            </div>
          </section>
        )}
        <nav className="detail-pagination" aria-label="Project navigation">
          {prev && (
            <Link href={"/projects/" + prev.slug}>
              <ArrowLeft size={16} /> {prev.title}
            </Link>
          )}
          {next && (
            <Link href={"/projects/" + next.slug}>
              {next.title} <ArrowRight size={16} />
            </Link>
          )}
        </nav>
        <Closing />
      </main>
    </>
  );
}
