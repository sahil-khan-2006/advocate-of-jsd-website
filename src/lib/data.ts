import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_PROGRAMMES,
  INITIAL_CAMPAIGNS,
  INITIAL_EVENTS,
  INITIAL_GALLERY,
  INITIAL_TRANSPARENCY_DOCS,
  INITIAL_FAQS,
} from "./seed-data";
import type {
  Campaign,
  FaqItem,
  GalleryItem,
  OrgEvent,
  Programme,
  SiteSettings,
  Testimonial,
  TransparencyDocument,
} from "@/db/schema";

const withIds = <T extends object>(items: readonly T[]) =>
  items.map((item, index) => ({ ...item, id: index + 1, createdAt: new Date(0) }));

const programmes = withIds(INITIAL_PROGRAMMES) as unknown as Programme[];
const campaigns = withIds(INITIAL_CAMPAIGNS) as unknown as Campaign[];
const events = withIds(INITIAL_EVENTS) as unknown as OrgEvent[];
const gallery = withIds(INITIAL_GALLERY) as unknown as GalleryItem[];
const documents = withIds(INITIAL_TRANSPARENCY_DOCS) as unknown as TransparencyDocument[];
const faqs = withIds(INITIAL_FAQS) as unknown as FaqItem[];

// The site uses bundled seed content until a CMS/database is configured.
export async function ensureDatabaseReady(): Promise<void> {}

export async function getSiteSettings() {
  return { ...DEFAULT_SITE_SETTINGS, id: 1, updatedAt: new Date(0) } as SiteSettings;
}

export async function getProgrammes(includeUnpublished = false) {
  return programmes.filter((item) => includeUnpublished || item.isPublished);
}

export async function getProgrammeBySlug(slug: string) {
  return programmes.find((item) => item.slug === slug) ?? null;
}

export async function getCampaigns() {
  return [...campaigns].sort((a, b) => a.sortOrder - b.sortOrder || b.id - a.id);
}

export async function getEvents() {
  return [...events].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.id - a.id);
}

export async function getGalleryItems() {
  return [...gallery].reverse();
}

export async function getTransparencyDocuments() {
  return [...documents].sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}

export async function getFaqs(includeUnpublished = false) {
  return faqs.filter((item) => includeUnpublished || item.isPublished);
}

export async function getTestimonials() {
  return [] as Testimonial[];
}

