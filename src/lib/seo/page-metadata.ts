import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

const MAX_TITLE_LENGTH = 65;

/** Default 1200x630 share image. JPEG because WhatsApp and Facebook do not reliably show AVIF. */
export const defaultSocialImage = {
  url: "/images/social/hodophile-share.jpg",
  width: 1200,
  height: 630,
  alt: "Hodophile Adventures Pakistan tours",
};

/** Adds the brand suffix only when it is not already present and the title stays short enough. */
export function pageTitle(title: string): NonNullable<Metadata["title"]> {
  const withBrand = `${title} | ${siteConfig.shortName}`;
  return /hodophile/i.test(title) || withBrand.length > MAX_TITLE_LENGTH ? { absolute: title } : title;
}

/** Uses the part before the colon when the full headline is too long for search results. */
export function shortTitle(title: string): string {
  if (title.length <= MAX_TITLE_LENGTH) return title;
  const main = title.split(":")[0].trim();
  return main.length >= 15 ? main : title;
}

/** Trims to whole sentences, or whole words, within the length Google shows. */
export function metaDescription(text: string, limit = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;
  const cut = clean.slice(0, limit + 1);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, limit - 1).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…`;
}
