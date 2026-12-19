import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export interface RegistrationRecord {
  key: string;
  label: string;
  value: string;
  status: "verified" | "placeholder";
  description: string;
}

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  orgName: text("org_name").notNull(),
  tagline: text("tagline").notNull(),
  hindiSlogan: text("hindi_slogan").notNull(),
  englishSlogan: text("english_slogan").notNull(),
  missionStatement: text("mission_statement").notNull(),
  aboutSummary: text("about_summary").notNull(),
  email: text("email").notNull(),
  whatsapp: text("whatsapp").notNull(),
  website: text("website").notNull(),
  registeredOffices: text("registered_offices").notNull(),
  patnaAddress: text("patna_address").notNull(),
  saharsaAddress: text("saharsa_address").notNull(),
  announcementText: text("announcement_text").notNull(),
  announcementActive: boolean("announcement_active").notNull().default(true),
  socialFacebook: text("social_facebook").notNull(),
  socialInstagram: text("social_instagram").notNull(),
  socialYoutube: text("social_youtube").notNull(),
  socialLinkedin: text("social_linkedin").notNull(),
  socialTwitter: text("social_twitter").notNull(),
  socialWhatsapp: text("social_whatsapp").notNull(),
  socialTelegram: text("social_telegram").notNull(),
  registrationRecords: jsonb("registration_records")
    .$type<RegistrationRecord[]>()
    .notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const programmes = pgTable("programmes", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  councilName: text("council_name").notNull(),
  statusBadge: text("status_badge").notNull(),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  imageUrl: text("image_url").notNull(),
  objectives: jsonb("objectives").$type<string[]>().notNull(),
  beneficiaries: jsonb("beneficiaries").$type<string[]>().notNull(),
  activities: jsonb("activities").$type<string[]>().notNull(),
  expectedImpact: text("expected_impact").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull().default("active"), // active | upcoming | completed
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
  objectives: jsonb("objectives").$type<string[]>().notNull(),
  activities: jsonb("activities").$type<string[]>().notNull(),
  participationInfo: text("participation_info").notNull(),
  location: text("location").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  eventType: text("event_type").notNull().default("upcoming"), // upcoming | past
  eventDate: text("event_date").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  isFeatured: boolean("is_featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const galleryItems = pgTable("gallery_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  eventName: text("event_name").notNull(),
  category: text("category").notNull(),
  mediaType: text("media_type").notNull().default("image"), // image | video
  mediaUrl: text("media_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  eventDate: text("event_date").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const transparencyDocuments = pgTable("transparency_documents", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  financialYear: text("financial_year").notNull(),
  description: text("description").notNull(),
  referenceNote: text("reference_note").notNull(),
  fileUrl: text("file_url"), // null when document is not yet uploaded
  fileName: text("file_name"),
  sortOrder: integer("sort_order").notNull().default(0),
  uploadedAt: timestamp("uploaded_at"),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(true),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  location: text("location").notNull(),
  quote: text("quote").notNull(),
  isVerified: boolean("is_verified").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  category: text("category").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("unread"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const uploadedFiles = pgTable("uploaded_files", {
  id: serial("id").primaryKey(),
  fileName: text("file_name").notNull(),
  mimeType: text("mime_type").notNull(),
  base64Data: text("base64_data").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SiteSettings = typeof siteSettings.$inferSelect;
export type Programme = typeof programmes.$inferSelect;
export type Campaign = typeof campaigns.$inferSelect;
export type OrgEvent = typeof events.$inferSelect;
export type GalleryItem = typeof galleryItems.$inferSelect;
export type TransparencyDocument = typeof transparencyDocuments.$inferSelect;
export type FaqItem = typeof faqs.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
