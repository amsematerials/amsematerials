import type { Metadata } from "next";
import { NEWS as koreanNews } from "@/data/news";
import { NEWS as englishNews } from "@/data/news.en";

export type Locale = "ko" | "en";

export const siteOrigin = "https://amsematerials.vercel.app";

const locales: Locale[] = ["ko", "en"];
const siteCopy = {
  ko: {
    title: "AMSE | 첨단소재 및 재료강도평가학 연구실",
    description: "국립창원대학교 첨단소재 및 재료강도평가학 연구실(AMSE)의 연구 분야와 구성원, 논문 및 소식을 소개합니다.",
    openGraphLocale: "ko_KR",
  },
  en: {
    title: "AMSE | Advanced Materials & Strength Evaluation Lab",
    description: "Explore the research, members, publications, and news of the Advanced Materials & Strength Evaluation Lab at Changwon National University.",
    openGraphLocale: "en_US",
  },
};

const pages = {
  "/": {
    ko: { title: siteCopy.ko.title, description: siteCopy.ko.description },
    en: { title: siteCopy.en.title, description: siteCopy.en.description },
  },
  "/research/": {
    ko: { title: "연구 분야 | AMSE", description: "AMSE 연구실의 연구 분야를 소개합니다." },
    en: { title: "Research | AMSE", description: "Explore the research areas of the AMSE laboratory." },
  },
  "/members/": {
    ko: { title: "현재 구성원 | AMSE", description: "AMSE 연구실의 교수진, 연구진 및 학생을 소개합니다." },
    en: { title: "Current Members | AMSE", description: "Meet the principal investigator, research staff, and students at AMSE." },
  },
  "/members/alumni/": {
    ko: { title: "졸업생 | AMSE", description: "AMSE 연구실의 졸업생을 소개합니다." },
    en: { title: "Alumni | AMSE", description: "Meet the alumni of the AMSE laboratory." },
  },
  "/publications/": {
    ko: { title: "연구 논문 | AMSE", description: "AMSE 연구실의 논문 목록과 출판 정보를 확인할 수 있습니다." },
    en: { title: "Publications | AMSE", description: "Browse research publications and publication details from the AMSE laboratory." },
  },
  "/news/": {
    ko: { title: "연구실 소식 | AMSE", description: "AMSE 연구실의 최신 소식과 미디어 자료를 확인할 수 있습니다." },
    en: { title: "News & Media | AMSE", description: "Read the latest news and media updates from the AMSE laboratory." },
  },
  "/board/": {
    ko: { title: "활동 사진 | AMSE", description: "AMSE 연구실의 학술 행사와 활동 사진을 둘러보세요." },
    en: { title: "Photo Gallery | AMSE", description: "Browse photos of academic events and activities at AMSE." },
  },
  "/contact/": {
    ko: { title: "연락처 및 오시는 길 | AMSE", description: "국립창원대학교 AMSE 연구실의 위치와 연락처를 확인할 수 있습니다." },
    en: { title: "Contact & Directions | AMSE", description: "Find directions and contact details for the AMSE laboratory at Changwon National University." },
  },
};

const newsByLocale = { ko: koreanNews, en: englishNews };

function pageUrl(locale: Locale, pathname: string) {
  return new URL(locale === "en" ? `/en${pathname}` : pathname, siteOrigin).href;
}

function languageUrls(pathname: string, available: Locale[]) {
  return Object.fromEntries(available.map((locale) => [locale, pageUrl(locale, pathname)]));
}

const shareImage = { url: "/og.jpg", width: 1200, height: 630, alt: "AMSE" };

function socialMetadata(locale: Locale, title: string, description: string, url?: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title, description, url, siteName: "AMSE", locale: siteCopy[locale].openGraphLocale,
      type: "website", images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}

export function rootMetadata(locale: Locale): Metadata {
  const { title, description } = siteCopy[locale];
  return {
    ...socialMetadata(locale, title, description),
    metadataBase: new URL(siteOrigin),
    icons: { icon: "/favicon.ico" },
  };
}

function localizedMetadata(
  locale: Locale,
  pathname: string,
  { title, description }: { title: string; description: string },
  available: Locale[],
): Metadata {
  const canonical = pageUrl(locale, pathname);
  return {
    ...socialMetadata(locale, title, description, canonical),
    alternates: { canonical, languages: languageUrls(pathname, available) },
  };
}

export function pageMetadata(locale: Locale, pathname: keyof typeof pages): Metadata {
  return localizedMetadata(locale, pathname, pages[pathname][locale], locales);
}

export function newsMetadata(locale: Locale, slug: string): Metadata {
  const item = newsByLocale[locale].find((entry) => entry.slug === slug);
  if (!item) return {};
  const available = locales.filter((lang) => newsByLocale[lang].some((entry) => entry.slug === slug));
  return localizedMetadata(locale, `/news/${slug}/`, {
    title: `${item.title.replace(/\s+/g, " ").trim()} | AMSE`,
    description: item.excerpt?.replace(/\s+/g, " ").trim() || pages["/news/"][locale].description,
  }, available);
}

export function sitemapEntries() {
  const newsSlugs = new Set([...koreanNews, ...englishNews].map((item) => item.slug));
  const entries = Object.keys(pages).map((pathname) => ({ pathname, available: locales }));
  for (const slug of newsSlugs) {
    const available = locales.filter((locale) => newsByLocale[locale].some((item) => item.slug === slug));
    entries.push({ pathname: `/news/${slug}/`, available });
  }

  return entries.flatMap(({ pathname, available }) => available.map((locale) => ({
    url: pageUrl(locale, pathname),
    alternates: { languages: languageUrls(pathname, available) },
  })));
}
