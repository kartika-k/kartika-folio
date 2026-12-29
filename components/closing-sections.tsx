"use client";
import { Award, BadgeCheck, GraduationCap, Medal } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { education, certifications } from "@/data/portfolio";
import { RevealSection, SectionTitle } from "./portfolio-ui";

export function EducationSection() {
  const reduced = useReducedMotion();
  if (!education.length) return null;
  return (
    <RevealSection id="education">
      <SectionTitle number="04">Education</SectionTitle>
      <div className="education-list">
        {education.map((e) => (
          <article className="education-card" key={e.degree}>
            <div className="education-tile">
              <GraduationCap size={21} />
            </div>
            <div className="education-copy">
              <h3>{e.degree}</h3>
              <p>{e.institute}</p>
              <div className="education-meta">
                <span className="mono">
                  {e.period} · {e.location}
                </span>
                <span className="cgpa">
                  CGPA <b>{e.cgpa}</b>
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!!certifications.length && (
        <div className="certification-block">
          <span className="mono certification-label">
            CERTIFICATIONS AND ACHIEVEMENTS
          </span>
          <div className="certification-list">
            {certifications.map((certificate, index) => {
              const kind = certificate.kind ?? "cert";
              const MedalIcon =
                kind === "elite" ? Medal : kind === "silver" ? Award : BadgeCheck;
              return (
                <motion.article
                  className={"certification-card cert-" + kind}
                  key={certificate.title}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduced ? 0 : 0.3,
                    delay: reduced ? 0 : index * 0.08,
                  }}
                >
                  <div className="certification-tile">
                    <MedalIcon size={19} />
                  </div>
                  <h3>{certificate.title}</h3>
                  <footer>
                    <span className="mono">{certificate.date}</span>
                    {certificate.certificateUrl && (
                      <a
                        href={certificate.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View ↗
                      </a>
                    )}
                  </footer>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}
    </RevealSection>
  );
}
