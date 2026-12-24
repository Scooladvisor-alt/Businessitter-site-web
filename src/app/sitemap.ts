import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { metiers } from "@/content/metiers";

const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/approche", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/metiers", priority: 0.9, changeFrequency: "monthly" },
  ...metiers.map((metier) => ({
    path: `/metiers/${metier.slug}`,
    priority: 0.9,
    changeFrequency: "monthly" as const,
  })),
  { path: "/a-propos", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/mentions-legales", priority: 0.2, changeFrequency: "yearly" },
  { path: "/confidentialite", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cgu", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route.path === "/" ? "" : route.path}`,
    lastModified: site.updatedAt,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
