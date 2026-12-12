import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nova-website-roan.vercel.app";

const ROUTES = [
  "",
  "/about",
  "/leadership",
  "/departments",
  "/subjects/mathematics",
  "/subjects/physics",
  "/subjects/english",
  "/subjects/programming",
  "/olympiads",
  "/research",
  "/events",
  "/membership",
  "/contact",
  "/academics",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
