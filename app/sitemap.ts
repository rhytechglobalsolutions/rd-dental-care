import type { MetadataRoute } from "next";
import { services } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.rddentalcare.com";
  const pages = [
    "",
    "about",
    "services",
    "team",
    "clinics",
    "academy",
    "contact",
    "home-care-dentistry",
  ];
  return [
    ...pages.map((p) => ({
      url: `${base}/${p}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
