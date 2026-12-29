"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  House,
  Smartphone,
  Briefcase,
  LayoutGrid,
  GraduationCap,
  Sun,
  Moon,
  Mail,
  ChevronLeft,
  Menu,
  MoreHorizontal,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { ContactLinks } from "./portfolio-ui";
import { education } from "@/data/portfolio";

const sections = [
  { id: "home", name: "Home", Icon: House },
  { id: "apps", name: "Apps", Icon: Smartphone },
  { id: "experience", name: "Experience", Icon: Briefcase },
  { id: "projects", name: "Projects", Icon: LayoutGrid },
  { id: "education", name: "Education", Icon: GraduationCap },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const isDark = !mounted || resolvedTheme === "dark";
  const [active, setActive] = useState("home");
  const activeSection = pathname.startsWith("/apps") ? "apps"
    : pathname.startsWith("/projects") ? "projects" : active;
  const [collapsed, setCollapsed] = useState(false);
  const [more, setMore] = useState(false);
  const [contact, setContact] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const contactTrigger = useRef<HTMLElement | null>(null);
  const collapseToggle = useRef<HTMLButtonElement>(null);
  const motionTransition = reduced
    ? { duration: 0.12 }
    : { type: "spring" as const, stiffness: 450, damping: 34 };

  useEffect(() => {
    try {
      setCollapsed(sessionStorage.getItem("portfolio-nav-collapsed") === "true");
    } catch {}
  }, []);
  function collapse(value: boolean, focus = false) {
    setCollapsed(value);
    setMore(false);
    try {
      sessionStorage.setItem("portfolio-nav-collapsed", String(value));
    } catch {}
    if (focus) requestAnimationFrame(() => collapseToggle.current?.focus());
  }
  useEffect(() => {
    if (pathname !== "/") return;
    const ordered = ["home", "apps", "experience", "projects", "education"];
    const updateActive = () => {
      const marker = window.innerHeight * 0.35;
      let current = ordered[0];
      for (const id of ordered) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);
  useEffect(() => {
    const el = dialog.current;
    if (contact && el && !el.open) el.showModal();
    else if (!contact && el?.open) el.close();
  }, [contact]);
  useEffect(() => {
    const openPanel = () => {
      contactTrigger.current = document.activeElement as HTMLElement;
      setMore(false);
      setContact(true);
    };
    window.addEventListener("open-contact-panel", openPanel);
    return () => window.removeEventListener("open-contact-panel", openPanel);
  }, []);
  useEffect(() => {
    if (!more) return;
    const close = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setMore(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [more]);

  function go(id: string) {
    setMore(false);
    setActive(id);
    if (pathname !== "/") router.push("/#" + id);
    else {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
        history.replaceState(null, "", "#" + id);
      }
    }
  }
  function openContact() {
    contactTrigger.current = document.activeElement as HTMLElement;
    setMore(false);
    setContact(true);
  }
  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    const update = () => setTheme(next);
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };
    if (doc.startViewTransition && !reduced) {
      document.documentElement.classList.add("theme-revealing");
      const transition = doc.startViewTransition(update) as { finished: Promise<void> };
      void transition.finished.finally(() =>
        document.documentElement.classList.remove("theme-revealing"),
      );
    } else {
      document.documentElement.classList.add("theme-fading");
      update();
      window.setTimeout(
        () => document.documentElement.classList.remove("theme-fading"),
        160,
      );
    }
  }
  const themeButton = (
    <button
      className="float-action"
      aria-label={
        isDark ? "Switch to light theme" : "Switch to dark theme"
      }
      onClick={toggleTheme}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "dark" : "light"}
          initial={reduced ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: 90 }}
          transition={{ duration: 0.16 }}
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <motion.div
        className="scroll-progress"
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
      />
      <LayoutGroup id="floating-navigation">
        <motion.nav
          ref={nav}
          layout={reduced ? false : "size"}
          aria-label="Main navigation"
          className={"floating-nav" + (collapsed ? " is-collapsed" : "")}
          initial={reduced ? { opacity: 0 } : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, layout: motionTransition }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && !collapsed) {
              e.preventDefault();
              collapse(true, true);
            }
          }}
        >
          {collapsed ? (
            <motion.button
              ref={collapseToggle}
              className="float-reopen"
              aria-label="Expand navigation"
              aria-expanded={false}
              aria-controls="floating-nav-items"
              onClick={() => collapse(false, true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Menu size={21} />
              <span className="active-dot" />
            </motion.button>
          ) : (
            <motion.div
              id="floating-nav-items"
              className="float-items"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              <div className="float-sections">
                {sections
                  .filter((s) => s.id !== "education" || education.length > 0)
                  .map(({ id, name, Icon }, i) => (
                    <div className="float-item" key={id}>
                      <button
                        className={"float-link" + (activeSection === id ? " selected" : "")}
                        aria-label={name}
                        aria-current={activeSection === id ? "location" : undefined}
                        onClick={() => go(id)}
                      >
                        {activeSection === id && (
                          <motion.span
                            className="float-indicator"
                            layoutId={reduced ? undefined : "active-section"}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={reduced ? { duration: 0.12 } : motionTransition}
                          />
                        )}
                        <Icon size={21} />
                      </button>
                      <span className="float-tooltip" aria-hidden="true">
                        {i > 0 && <b>{String(i).padStart(2, "0")}</b>} {name}
                      </span>
                    </div>
                  ))}
              </div>
              <div className="float-divider" />
              <div className="float-desktop-actions">
                <div className="float-item">
                  {themeButton}
                  <span className="float-tooltip" aria-hidden="true">
                    Toggle theme
                  </span>
                </div>
                <div className="float-item">
                  <button
                    className="float-action"
                    aria-label="Get in touch"
                    onClick={openContact}
                  >
                    <Mail size={19} />
                  </button>
                  <span className="float-tooltip" aria-hidden="true">
                    Get in touch
                  </span>
                </div>
                <div className="float-item">
                  <button
                    ref={collapseToggle}
                    className="float-action"
                    aria-label="Collapse navigation"
                    aria-expanded={true}
                    aria-controls="floating-nav-items"
                    onClick={() => collapse(true, true)}
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <span className="float-tooltip" aria-hidden="true">
                    Collapse
                  </span>
                </div>
              </div>
              <div className="float-mobile-actions">
                <button
                  className="float-link"
                  aria-label="More navigation options"
                  aria-expanded={more}
                  onClick={() => setMore(!more)}
                >
                  <MoreHorizontal size={21} />
                </button>
                <AnimatePresence>
                  {more && (
                    <motion.div
                      className="float-popover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {themeButton}
                      <button
                        className="float-action"
                        aria-label="Get in touch"
                        onClick={openContact}
                      >
                        <Mail size={19} />
                      </button>
                      <button
                        className="float-action"
                        aria-label="Collapse navigation"
                        aria-expanded={true}
                        aria-controls="floating-nav-items"
                        onClick={() => collapse(true, true)}
                      >
                        <ChevronLeft size={19} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </motion.nav>
      </LayoutGroup>
      <dialog
        ref={dialog}
        className="nav-contact-drawer"
        aria-label="Get in touch"
        onClose={() => {
          setContact(false);
          if (contactTrigger.current?.isConnected) contactTrigger.current.focus();
          else
            nav.current
              ?.querySelector<HTMLButtonElement>('[aria-label="More navigation options"]')
              ?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setContact(false);
        }}
      >
        <div className="drawer-heading">
          <h2>Get in touch</h2>
          <button
            className="float-action"
            aria-label="Close contact drawer"
            onClick={() => setContact(false)}
          >
            <X size={20} />
          </button>
        </div>
        <ContactLinks />
      </dialog>
    </>
  );
}
