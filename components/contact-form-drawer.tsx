"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Copy, Check } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { profile } from "@/data/portfolio";

export function ContactFormDrawer() {
  const trigger = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const show = () => {
      trigger.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    window.addEventListener("open-hero-contact", show);
    if (location.hash === "#contact") show();
    return () => window.removeEventListener("open-hero-contact", show);
  }, []);
  function close() {
    setOpen(false);
    setErrors({});
    setNotice("");
    setCopied(false);
    if (location.hash === "#contact")
      history.replaceState(null, "", location.pathname + location.search);
    requestAnimationFrame(() => trigger.current?.focus());
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim()))
      next.email = "Please enter a valid email.";
    const message = String(data.get("message") ?? "").trim();
    if (message.length < 10 || message.length > 2000)
      next.message = "Enter a message between 10 and 2,000 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\n" + message,
    );
    setNotice(
      "Your email app is opening with the message addressed to " +
        profile.email +
        ". Send it there to complete delivery.",
    );
    window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <Sheet
      open={open}
      onOpenChange={(value) => {
        if (!value) close();
      }}
      title="Let's connect"
      description={profile.contactDescription}
    >
      <form onSubmit={submit} noValidate>
        {(["name", "email", "message"] as const).map((field) => (
          <div className="form-field" key={field}>
            <label htmlFor={"contact-" + field}>
              {field[0].toUpperCase() + field.slice(1)}
            </label>
            {field === "message" ? (
              <textarea
                id={"contact-" + field}
                name={field}
                required
                minLength={10}
                maxLength={2000}
                aria-invalid={!!errors[field]}
                aria-describedby={errors[field] ? "error-" + field : undefined}
                rows={5}
              />
            ) : (
              <input
                id={"contact-" + field}
                name={field}
                type={field === "email" ? "email" : "text"}
                required
                autoComplete={field === "email" ? "email" : "name"}
                aria-invalid={!!errors[field]}
                aria-describedby={errors[field] ? "error-" + field : undefined}
              />
            )}
            {errors[field] && (
              <span className="field-error" id={"error-" + field}>
                {errors[field]}
              </span>
            )}
          </div>
        ))}
        <button className="button primary" type="submit">
          Send message
        </button>
        {notice && (
          <p className="contact-toast" role="status" aria-live="polite">
            {notice}
          </p>
        )}
      </form>
      <div className="form-reach">
        <h3>Or reach me on</h3>
        {[
          ["LinkedIn", profile.socials.linkedin],
          ["GitHub", profile.socials.github],
          ["X", profile.socials.x],
          ["LeetCode", profile.socials.leetcode],
          ["Resume", profile.resumeUrl],
        ].map(
          ([label, url]) =>
            url && (
              <a
                key={label}
                data-brand={label.toLowerCase()}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label} ↗
              </a>
            ),
        )}
        <button type="button" onClick={copy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
    </Sheet>
  );
}
