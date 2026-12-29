import type { Metadata } from "next";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${profile.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteUrl}${path}`,
      type: "website",
    },
  };
}
