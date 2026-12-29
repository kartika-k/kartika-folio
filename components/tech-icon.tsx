"use client";
import { Code2 } from "lucide-react";
import type { CSSProperties } from "react";
import { brands, fallbacks, techKey } from "@/lib/tech";
function luminance(hex: string) {
  const c = [0, 2, 4]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function colorFor(hex: string, backgrounds: string[]) {
  return hex && backgrounds.every((bg) => contrast(hex, bg) >= 3)
    ? "#" + hex
    : "currentColor";
}

export function TechIcon({ name, size = 17 }: { name: string; size?: number }) {
  const key = techKey(name);
  const brand = brands[key];
  if (!brand) {
    const [FallbackIcon, darkColor, lightColor] = fallbacks[key] ?? [
      Code2,
      "currentColor",
      "currentColor",
    ];
    return (
      <span
        className="tech-fallback"
        style={
          {
            "--fallback-dark": darkColor,
            "--fallback-light": lightColor,
            width: size + 4,
            height: size + 4,
          } as CSSProperties
        }
        aria-hidden="true"
      >
        <FallbackIcon size={size} />
      </span>
    );
  }
  const [Icon, hex] = brand;
  const preserveBrandColor = [
    "tanstackquery",
    "reactquery",
    "axios",
    "backblazeb2",
  ].includes(key);
  const style = {
    "--brand-dark":
      key === "razorpay"
        ? "#80B7FF"
        : preserveBrandColor && hex
          ? "#" + hex
          : colorFor(hex, ["0F172B", "141E36", "070B18"]),
    "--brand-light":
      preserveBrandColor && hex
        ? "#" + hex
        : colorFor(hex, ["FFFFFF", "EDF1F8", "F7F9FC"]),
  } as CSSProperties;
  return <Icon size={size} className="brand-icon" style={style} aria-hidden="true" />;
}

