import type { MetadataRoute } from "next";
import { getProgrammes } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.advofjsd.com";
  const staticRoutes = [
    "",
    "/about",
    "/programmes",
    "/campaigns",
    "/events-gallery",
    "/internship",
    "/donation",
    "/transparency",
    "/faqs",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  let programmeRoutes: MetadataRoute.Sitemap = [];
  try {
    const progs = await getProgrammes();
    programmeRoutes = progs.map((p) => ({
      url: `${baseUrl}/programmes/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));
  } catch {
    programmeRoutes = [];
  }

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1.0 : 0.85,
    })),
    ...programmeRoutes,
  ];
}
