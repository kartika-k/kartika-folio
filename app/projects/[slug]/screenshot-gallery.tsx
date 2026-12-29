"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function ScreenshotGallery({
  title,
  screenshots,
}: {
  title: string;
  screenshots: string[];
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [active]);

  return (
    <>
      <div className="screenshot-grid">
        {screenshots.map((src, index) => (
          <button
            type="button"
            className="screenshot-thumb"
            key={src}
            aria-label={`Open ${title} screenshot ${index + 1}`}
            onClick={() => setActive(src)}
          >
            <Image
              src={src}
              alt={`${title} screenshot ${index + 1}`}
              fill
              sizes="(min-width: 900px) 220px, (min-width: 640px) 320px, 45vw"
            />
          </button>
        ))}
      </div>
      {active && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close screenshot"
            onClick={() => setActive(null)}
          >
            <X size={21} />
          </button>
          <div className="lightbox-image">
            <Image src={active} alt={`${title} enlarged screenshot`} fill sizes="100vw" />
          </div>
        </div>
      )}
    </>
  );
}
