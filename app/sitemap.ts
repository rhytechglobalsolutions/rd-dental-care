
import type { MetadataRoute } from "next";
import { services } from "@/lib/site";
import { getPublishedPosts } from "@/lib/sanity";

const BASE_URL = "https://www.rddentalcare.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    "",
    "about",
    "services",
    "team",
    "clinics",
    "academy",
    "contact",
    "home-care-dentistry",
    "blogs",
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: page ? `${BASE_URL}/${page}` : BASE_URL,
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));

  const serviceUrls: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const posts = await getPublishedPosts();

  const blogUrls: MetadataRoute.Sitemap = posts.map(
    (post: { slug: string; publishedAt: string }) => ({
      url: `${BASE_URL}/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticUrls, ...serviceUrls, ...blogUrls];
}
