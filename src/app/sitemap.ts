import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nova-website-roan.vercel.app";

const ROUTES = [
  "",
  "/olympiads",
  "/lessons",
  "/leaderboard",
  "/challenge",
  "/ai-ustoz",
  "/events",
  "/verify",
  "/about",
  "/leadership",
  "/departments",
  "/subjects/mathematics",
  "/subjects/physics",
  "/subjects/english",
  "/subjects/programming",
  "/research",
  "/membership",
  "/contact",
  "/academics",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency:
      route === "" || route === "/olympiads" || route === "/lessons"
        ? "weekly"
        : "monthly",
    priority:
      route === ""
        ? 1.0
        : route === "/olympiads" || route === "/lessons"
          ? 0.9
          : 0.8,
  }));
}
