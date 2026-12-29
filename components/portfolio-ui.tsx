"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  FileText,
  Grid2X2,
  List,
  Link2,
  Mail,
  QrCode,
  Play,
  Copy,
  Check,
  Code2,
} from "lucide-react";
import { SiGithub, SiX, SiLeetcode } from "react-icons/si";
import { TechIcon } from "./tech-icon";
import { AboutMeDrawer } from "./about-me-drawer";
import { FaLinkedin } from "react-icons/fa";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import {
  apps,
  experience,
  profile,
  projects,
  techRows,
  type App,
  type Project,
} from "@/data/portfolio";

function TechChip({ name }: { name: string }) {
  return (
    <span className="tech-chip">
      <TechIcon name={name} />
      {name}
    </span>
  );
}
export { Header } from "./floating-navigation";
const socials = () =>
  [
    { label: "GitHub", url: profile.socials.github, Icon: SiGithub },
    // { label: "X", url: profile.socials.x, Icon: SiX },
    { label: "LinkedIn", url: profile.socials.linkedin, Icon: FaLinkedin },
    { label: "Email", url: profile.email ? "mailto:" + profile.email : "", Icon: Mail },
    // { label: "LeetCode", url: profile.socials.leetcode, Icon: SiLeetcode },
  ].filter((s) => s.url);
const taglinePhrases = Array.from(
  new Set(
    profile.taglinePhrases
      .filter((phrase) => typeof phrase === "string" && phrase.trim().length > 0)
      .map((phrase) => phrase.trim()),
  ),
);

export function Hero() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => {
    if (reduced || taglinePhrases.length < 2) return;
    const t = setInterval(
      () => setIdx((i) => (i + 1) % taglinePhrases.length),
      3000,
    );
    return () => clearInterval(t);
  }, [reduced]);
  const activeTagline =
    taglinePhrases[
      reduced ? 0 : taglinePhrases.length > 0 ? idx % taglinePhrases.length : 0
    ] ?? "";
  return (
    <section id="home" className="hero">
      <div className="identity">
        <div className="avatar">
          <span>
            {profile.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
          {profile.avatar && !imageFailed && (
            <Image
              src={profile.avatar}
              alt={profile.name + " portrait"}
              width={120}
              height={120}
              priority
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        <div>
          <h1>{profile.name}</h1>
          <div className="socials">
            {socials().map(({ label, url, Icon }) => (
              <a
                key={label}
                data-brand={label.toLowerCase()}
                href={url}
                aria-label={label}
                target={url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="tagline">
        <span className="phrase-wrap" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.strong
              key={reduced ? 0 : idx}
              initial={reduced ? false : { opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: reduced ? 0 : 0.5 }}
            >
              {activeTagline}
            </motion.strong>
          </AnimatePresence>
        </span>{" "}
        — {profile.taglineContinuation}
      </p>
      <p className="intro">
        {profile.intro.map((s, i) =>
          s.tech ? (
            <TechChip
              key={i}
              name={techRows.flat().find((t) => t.key === s.tech)?.label ?? s.tech}
            />
          ) : (
            <span key={i}>{s.text}</span>
          ),
        )}
      </p>
      <div className="hero-actions">
        <Button asChild>
          <button type="button" onClick={() => window.dispatchEvent(new Event("open-contact-panel"))}>
            Get in Touch <ChevronRight size={17} />
          </button>
        </Button>
        {profile.resumeUrl && !profile.resumeUrl.includes("PLACEHOLDER") && (
          <Button asChild variant="secondary">
            <a target="_blank" rel="noopener noreferrer" href={profile.resumeUrl}>
              Resume <FileText size={16} />
            </a>
          </Button>
        )}
        <AboutMeDrawer />
      </div>
    </section>
  );
}
export function SectionTitle({
  children,
  id,
  action,
  number,
}: {
  children: string;
  id?: string;
  action?: React.ReactNode;
  number?: string;
}) {
  return (
    <div className="section-title">
      <div className="section-heading">
        {number && (
          <span className="section-number">
            {number} / {children.toUpperCase()}
          </span>
        )}
        <h2 id={id}>{children}</h2>
      </div>
      {action}
    </div>
  );
}
export function RevealSection({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      id={id}
      className="section"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: reduced ? 0 : 0.4, delay: 0.07 }}
    >
      {children}
    </motion.section>
  );
}
export function Technologies() {
  const [grid, setGrid] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section className="section" aria-labelledby="technology-title">
      <SectionTitle
        id="technology-title"
        action={
          <button
            className="icon-button"
            aria-label="Toggle view"
            title="Toggle view"
            aria-pressed={grid || !!reduced}
            onClick={() => setGrid(!grid)}
          >
            {grid || reduced ? <List size={18} /> : <Grid2X2 size={18} />}
          </button>
        }
      >
        Stack
      </SectionTitle>
      <motion.div
        layout={!reduced}
        className={"tech-rows " + (grid || reduced ? "static" : "marquee")}
      >
        {techRows.map((row, i) => (
          <div key={i} className="tech-row">
            <div className={"tech-track direction-" + (i % 2)}>
              {[...row, ...(!grid && !reduced ? row : [])].map((t, j) => (
                <TechChip key={t.key + "-" + j} name={t.label} />
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card project-card-text">
      <Link
        className="project-card-overlay"
        href={"/projects/" + project.slug}
        aria-label={"View details for " + project.title}
      />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tech">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="project-tech-chip">
            <TechIcon name={t} size={14} /> {t}
          </span>
        ))}
        {project.tech.length > 4 && <small>+{project.tech.length - 4}</small>}
      </div>
      <footer>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <Link2 size={15} /> Live demo
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <SiGithub size={16} /> Source
          </a>
        )}
      </footer>
    </article>
  );
}
export function ProjectsList({ all = false }: { all?: boolean }) {
  return (
    <>
      <div className="project-grid">
        {(all ? projects : projects.slice(0, 4)).map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {!all && projects.length > 4 && (
        <div className="center-action">
          <Link className="button primary" href="/projects">
            View all Projects <ChevronRight size={17} />
          </Link>
        </div>
      )}
    </>
  );
}
function AppCard({ app, index }: { app: App; index: number }) {
  const [show, setShow] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const [iconFailed, setIconFailed] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!show) return;
    const close = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setShow(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", key);
    };
  }, [show]);
  const brandStyle = {
    "--app-brand": app.brandColor,
    "--app-art": app.slug === "agrit-b2b" ? "#cf397b" : app.brandColor,
  } as React.CSSProperties;
  return (
    <motion.article
      className="app-card"
      style={brandStyle}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : index * 0.07 }}
    >
      <Link
        className="app-card-overlay"
        href={"/apps/" + app.slug}
        aria-label={"View details for " + app.name}
      />
      <div className="app-preview" aria-hidden="true">
        {app.screenshots?.length ? (
        <div className="app-phones">
          {[0, 1, 2].map((phone) => {
            const screenshots = app.screenshots ?? [];
            const screenshot = screenshots.length
              ? screenshots[phone % screenshots.length]
              : undefined;
            return (
              <motion.div
                className={"app-phone phone-" + phone}
                key={phone}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: reduced ? 0 : 0.3,
                  delay: reduced ? 0 : phone * 0.1,
                }}
              >
                <div className="app-phone-screen">
                  {screenshot ? (
                    <Image
                      src={screenshot}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 28vw, (max-width: 900px) 24vw, 160px"
                      className="app-phone-image"
                    />
                  ) : (
                    <div className="generated-app-ui">
                      <span className="generated-app-bar" />
                      <span className="generated-app-heading" />
                      <span className="generated-app-block" />
                      <span className="generated-app-chart" />
                      <span className="generated-app-footer" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
        ) : (
          <div className="app-preview-brand">
            {app.icon && !iconFailed ? (
              <Image src={app.icon} alt="" width={48} height={48} onError={() => setIconFailed(true)} />
            ) : <Code2 size={28} />}
            <span>{app.name}</span>
          </div>
        )}
        <svg className="app-preview-wave" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 12 C130 48 260 4 390 24 C480 40 548 22 600 0 L600 48 L0 48 Z" />
        </svg>
        <div className="app-preview-icon">
          {app.icon && !iconFailed ? (
            <Image src={app.icon} alt="" width={48} height={48} onError={() => setIconFailed(true)} />
          ) : <Code2 size={24} />}
        </div>
      </div>
      <div className="app-card-body">
        <div className="app-card-heading">
          <div className="app-title-copy">
            <h3>{app.name}</h3>
            <span className="app-category">{app.category}</span>
          </div>
        </div>
        <p className="app-description">{app.description}</p>
        <div className="app-tech-chips">
          {app.tech.slice(0, 4).map((tech) => (
            <span className="app-tech-chip" key={tech}>
              <TechIcon name={tech} size={14} />
              {tech}
            </span>
          ))}
          {app.tech.length > 4 && (
            <span className="app-tech-chip app-tech-more">+{app.tech.length - 4}</span>
          )}
        </div>
        {app.playStoreUrl && <div className="app-card-footer">
            <a
              className="app-play-button"
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open " + app.name + " on Google Play"}
              title="Google Play"
            >
              <Play size={14} fill="currentColor" />
              Get it on Google Play
            </a>
            <div className="qr-wrap" ref={wrap}>
              <button
                className="app-qr-button"
                type="button"
                onClick={() => setShow(!show)}
                aria-label={"Show QR code for " + app.name}
                aria-expanded={show}
              >
                <QrCode size={17} />
              </button>
              {show && (
                <div className="qr-pop">
                  <QRCodeSVG value={app.playStoreUrl} size={144} marginSize={4} />
                  <span>Scan to install on your phone</span>
                </div>
              )}
            </div>
        </div>}
      </div>
    </motion.article>
  );
}
export function AppsList({ all = false }: { all?: boolean }) {
  const visibleApps = apps.filter((app) => app.visible !== false);
  const displayedApps = all ? visibleApps : visibleApps.slice(0, 4);
  return (
    <>
      <div className="app-grid">
        {displayedApps.map((app, index) => (
          <AppCard key={app.slug} app={app} index={index} />
        ))}
      </div>
      {!all && visibleApps.length > 4 && (
        <div className="center-action">
          <Link className="button primary" href="/apps">
            View all Apps <ChevronRight size={17} />
          </Link>
        </div>
      )}
    </>
  );
}
export function ExperienceList() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="experience-list">
      {experience.map((e) => {
        const expanded = open === e.company;
        const detailsId =
          "experience-details-" +
          e.company.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return (
          <article className="experience-entry" key={e.company}>
            <div className="experience-card">
              <button
                type="button"
                className="experience-summary"
                aria-expanded={expanded}
                aria-controls={detailsId}
                onClick={() => setOpen(expanded ? null : e.company)}
              >
                <span className="experience-heading">
                  <span className="experience-heading-copy">
                    <span className="experience-role">{e.role}</span>
                    <span className="company-line">
                      {e.company} · {e.location}
                    </span>
                  </span>
                  <span className="experience-date mono">
                    <span>{e.period.replace(/\s*—\s*/g, " – ")}</span>
                    {e.current && <span className="experience-present">Current</span>}
                  </span>
                </span>
                <span className="tag-row experience-tags">
                  {e.tags.map((t) => (
                    <span key={t}>
                      <TechIcon name={t} size={14} /> {t}
                    </span>
                  ))}
                </span>
                <span className="experience-summary-row">
                  {e.plainEnglish && <span className="experience-intro">{e.plainEnglish}</span>}
                  <span className="view-details">
                    {expanded ? "Hide details" : "View details"}
                    <motion.span
                      animate={{ rotate: expanded ? 180 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.3 }}
                    >
                      <ChevronDown size={17} />
                    </motion.span>
                  </span>
                </span>
              </button>
              <motion.div
                id={detailsId}
                className="experience-details"
                initial={false}
                animate={
                  expanded
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : {
                        height: { duration: 0.3, ease: "easeOut" },
                        opacity: { duration: 0.2 },
                      }
                }
                aria-hidden={!expanded}
              >
                <motion.div
                  initial={reduced ? false : "hidden"}
                  animate={expanded ? "visible" : "hidden"}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: reduced ? 0 : 0.045 },
                    },
                  }}
                >
                  <ul className="experience-bullets">
                    {e.bullets.map((bullet) => (
                      <motion.li
                        key={bullet}
                        variants={{
                          hidden: { opacity: 0, y: reduced ? 0 : 5 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: reduced ? 0 : 0.2 }}
                      >
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Closing() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const copyTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    },
    [],
  );
  async function copyEmail() {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2000);
  }
  return (
    <>
      <section className="closing-panel" aria-label="Start a project">
        <h2>
          Open to full-time Full Stack and React Native roles. <span>Let&apos;s talk.</span>
        </h2>
        <div className="closing-actions">
          <button className="closing-contact-button" type="button" onClick={() => window.dispatchEvent(new Event("open-contact-panel"))}>
            Get in touch <ArrowUpRight size={16} />
          </button>
          {profile.email && (
            <button className="closing-copy-button" type="button" onClick={copyEmail}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied!" : copyFailed ? "Copy failed" : "Copy email"}
            </button>
          )}
        </div>
      </section>
      <footer className="site-footer">
        <span>Developed by {profile.name} · Next.js · Tailwind CSS · Framer Motion · Vercel</span>
      </footer>
    </>
  );
}
export function BackLink() {
  return (
    <Link href="/" className="back-link">
      <ArrowLeft size={16} /> Back to Home
    </Link>
  );
}
export function ContactLinks() {
  const links = [
    ...socials(),
    ...(profile.resumeUrl && !profile.resumeUrl.includes("PLACEHOLDER")
      ? [{ label: "Resume", url: profile.resumeUrl, Icon: FileText }]
      : []),
  ];
  return (
    <div className="contact-links">
      {links.map(({ label, url, Icon }) => (
        <a
          key={label}
          data-brand={label.toLowerCase()}
          href={url}
          target={url.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
        >
          <span>
            <Icon size={20} />
          </span>
          {label}
          <ArrowUpRight size={17} />
        </a>
      ))}
    </div>
  );
}
