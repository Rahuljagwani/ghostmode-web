import { MetadataRoute } from "next";
import { getLivePosts, postPath, publishTime, SITE_URL } from "@/lib/blog";
import { ASSISTANT_PAGES, assistantHreflang, type AssistantLang } from "@/lib/i18n";

// When the translated pages last changed.
const TRANSLATIONS_UPDATED = new Date("2026-11-21T00:00:00Z");

// Picks up scheduled blog posts as they go live.
export const revalidate = 600;

async function getBlogPosts(): Promise<{ slug: string; lastModified: Date }[]> {
  return getLivePosts().map((p) => ({
    slug: p.slug,
    lastModified: p.updated > p.published ? new Date(`${p.updated}T00:00:00Z`) : publishTime(p),
  }));
}

// When the static pages last changed. Update this when you edit them, so lastmod stays an honest signal.
const PAGES_UPDATED = new Date("2026-11-09T00:00:00Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  const newestPost = posts.reduce((d, p) => (p.lastModified > d ? p.lastModified : d), new Date(0));
  // The homepage lists the latest guides, so it changes when a new post goes live.
  const homeUpdated = newestPost > PAGES_UPDATED ? newestPost : PAGES_UPDATED;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: homeUpdated,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/ai-interview-assistant`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: assistantHreflang() },
    },
    // Translated versions of the page above (src/lib/i18n.ts).
    ...(Object.keys(ASSISTANT_PAGES) as AssistantLang[])
      .filter((lang) => lang !== "en")
      .map((lang) => ({
        url: `${SITE_URL}${ASSISTANT_PAGES[lang]}`,
        lastModified: TRANSLATIONS_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages: assistantHreflang() },
      })),
    {
      url: `${SITE_URL}/ai-coding-interview-assistant`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/tools/ats-resume-checker`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/interview-question-predictor`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/tell-me-about-yourself-generator`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/resume-bullet-point-generator`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/star-method-answer-generator`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/cluely-alternative`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/final-round-ai-alternative`,
      lastModified: new Date("2026-11-06T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lockedin-ai-alternative`,
      lastModified: new Date("2026-11-06T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/interview-coder-alternative`,
      lastModified: new Date("2026-11-06T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/parakeet-ai-alternative`,
      lastModified: new Date("2026-11-06T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/chiku-ai-alternative`,
      lastModified: new Date("2026-12-01T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ai-interview-assistant-no-subscription`,
      lastModified: new Date("2026-11-09T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: new Date("2026-11-09T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/how-we-write`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/download`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // If you have a blog index page, include it too
  const blogIndex: MetadataRoute.Sitemap = posts.length > 0
    ? [{
        url: `${SITE_URL}/blog`,
        lastModified: newestPost,
        changeFrequency: "weekly",
        priority: 0.8,
      }]
    : [];

  // Blogs in other languages: /<lang>/blog and /<lang>/blog/<slug>. These posts have no English twin, so no hreflang.
  const localizedBlogs: MetadataRoute.Sitemap = (Object.keys(ASSISTANT_PAGES) as AssistantLang[])
    .filter((lang): lang is Exclude<AssistantLang, "en"> => lang !== "en")
    .flatMap((lang) => {
      const langPosts = getLivePosts(new Date(), lang).map((p) => ({
        url: `${SITE_URL}${postPath(p)}`,
        lastModified: p.updated > p.published ? new Date(`${p.updated}T00:00:00Z`) : publishTime(p),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
      if (!langPosts.length) return [];
      const newest = langPosts.reduce((d, p) => (p.lastModified > d ? p.lastModified : d), new Date(0));
      return [
        { url: `${SITE_URL}/${lang}/blog`, lastModified: newest, changeFrequency: "weekly" as const, priority: 0.6 },
        ...langPosts,
      ];
    });

  return [...staticPages, ...blogIndex, ...blogPages, ...localizedBlogs];
}
