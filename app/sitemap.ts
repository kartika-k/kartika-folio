import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { apps, projects } from "@/data/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/apps", ...projects.map((p) => "/projects/" + p.slug),
    ...apps.filter((app) => app.visible !== false).map((app) => "/apps/" + app.slug)].map(
    (path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const }),
  );
}
