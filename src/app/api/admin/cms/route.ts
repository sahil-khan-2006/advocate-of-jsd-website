import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import {
  siteSettings,
  programmes,
  campaigns,
  events,
  galleryItems,
  transparencyDocuments,
  faqs,
  testimonials,
  contactMessages,
  newsletterSubscribers,
} from "@/db/schema";
import {
  ensureDatabaseReady,
  getSiteSettings,
  getProgrammes,
  getCampaigns,
  getEvents,
  getGalleryItems,
  getTransparencyDocuments,
  getFaqs,
} from "@/lib/data";
import { desc, eq } from "drizzle-orm";

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 75) || `item-${Date.now()}`
  );
}

function parseLines(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(val || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const [settings, allProgrammes, allCampaigns, allEvents, allGallery, allDocs, allFaqs] = await Promise.all([
      getSiteSettings(), getProgrammes(true), getCampaigns(), getEvents(), getGalleryItems(), getTransparencyDocuments(), getFaqs(true),
    ]);
    const [allTestimonials, messages, subscribers] = process.env.DATABASE_URL
      ? await Promise.all([
          db.select().from(testimonials).orderBy(desc(testimonials.id)),
          db.select().from(contactMessages).orderBy(desc(contactMessages.id)),
          db.select().from(newsletterSubscribers).orderBy(desc(newsletterSubscribers.id)),
        ])
      : [[], [], []];

    return NextResponse.json({ settings, programmes: allProgrammes, campaigns: allCampaigns, events: allEvents, gallery: allGallery, transparency: allDocs, faqs: allFaqs, testimonials: allTestimonials, messages, subscribers });
  } catch (error) {
    console.error("CMS load error:", error);
    return NextResponse.json({ error: "Could not load administrator content. Check the database connection and try again." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const { resource, action, payload, id } = body;

    if (resource === "settings" && action === "update") {
      const current = await getSiteSettings();
      await db
        .update(siteSettings)
        .set({
          orgName: String(payload.orgName ?? current.orgName),
          tagline: String(payload.tagline ?? current.tagline),
          hindiSlogan: String(payload.hindiSlogan ?? current.hindiSlogan),
          englishSlogan: String(payload.englishSlogan ?? current.englishSlogan),
          missionStatement: String(payload.missionStatement ?? current.missionStatement),
          aboutSummary: String(payload.aboutSummary ?? current.aboutSummary),
          email: String(payload.email ?? current.email),
          whatsapp: String(payload.whatsapp ?? current.whatsapp),
          website: String(payload.website ?? current.website),
          registeredOffices: String(payload.registeredOffices ?? current.registeredOffices),
          patnaAddress: String(payload.patnaAddress ?? current.patnaAddress),
          saharsaAddress: String(payload.saharsaAddress ?? current.saharsaAddress),
          announcementText: String(payload.announcementText ?? current.announcementText),
          announcementActive: Boolean(
            payload.announcementActive ?? current.announcementActive
          ),
          socialFacebook: String(payload.socialFacebook ?? current.socialFacebook),
          socialInstagram: String(payload.socialInstagram ?? current.socialInstagram),
          socialYoutube: String(payload.socialYoutube ?? current.socialYoutube),
          socialLinkedin: String(payload.socialLinkedin ?? current.socialLinkedin),
          socialTwitter: String(payload.socialTwitter ?? current.socialTwitter),
          socialWhatsapp: String(payload.socialWhatsapp ?? current.socialWhatsapp),
          socialTelegram: String(payload.socialTelegram ?? current.socialTelegram),
          registrationRecords: Array.isArray(payload.registrationRecords)
            ? payload.registrationRecords
            : current.registrationRecords,
          updatedAt: new Date(),
        })
        .where(eq(siteSettings.id, current.id));
    } else if (resource === "programmes") {
      if (action === "create") {
        const baseSlug = slugify(payload.slug || payload.title || "programme");
        await db.insert(programmes).values({
          slug: `${baseSlug}-${Date.now().toString().slice(-4)}`,
          title: String(payload.title),
          councilName: String(payload.councilName || "JSD Council Initiative"),
          statusBadge: String(payload.statusBadge || "Council Initiative"),
          shortDescription: String(payload.shortDescription),
          fullDescription: String(payload.fullDescription || payload.shortDescription),
          imageUrl: String(
            payload.imageUrl ||
              "https://images.pexels.com/photos/35558791/pexels-photo-35558791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          ),
          objectives: parseLines(payload.objectives),
          beneficiaries: parseLines(payload.beneficiaries),
          activities: parseLines(payload.activities),
          expectedImpact: String(payload.expectedImpact || ""),
          sortOrder: Number(payload.sortOrder || 10),
          isPublished: payload.isPublished !== false,
        });
      } else if (action === "update" && id) {
        await db
          .update(programmes)
          .set({
            title: String(payload.title),
            councilName: String(payload.councilName),
            statusBadge: String(payload.statusBadge),
            shortDescription: String(payload.shortDescription),
            fullDescription: String(payload.fullDescription),
            imageUrl: String(payload.imageUrl),
            objectives: parseLines(payload.objectives),
            beneficiaries: parseLines(payload.beneficiaries),
            activities: parseLines(payload.activities),
            expectedImpact: String(payload.expectedImpact),
            sortOrder: Number(payload.sortOrder || 0),
            isPublished: Boolean(payload.isPublished),
          })
          .where(eq(programmes.id, Number(id)));
      } else if (action === "delete" && id) {
        await db.delete(programmes).where(eq(programmes.id, Number(id)));
      }
    } else if (resource === "campaigns") {
      if (action === "create") {
        await db.insert(campaigns).values({
          slug: `${slugify(payload.title || "campaign")}-${Date.now().toString().slice(-4)}`,
          title: String(payload.title),
          subtitle: String(payload.subtitle || "JSD Social Awareness Initiative"),
          category: String(payload.category || "Social Awareness"),
          status: String(payload.status || "active"),
          imageUrl: String(
            payload.imageUrl ||
              "https://images.pexels.com/photos/35552523/pexels-photo-35552523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          ),
          description: String(payload.description),
          objectives: parseLines(payload.objectives),
          activities: parseLines(payload.activities),
          participationInfo: String(payload.participationInfo || ""),
          location: String(payload.location || "Patna & Saharsa, Bihar"),
          sortOrder: Number(payload.sortOrder || 10),
        });
      } else if (action === "update" && id) {
        await db
          .update(campaigns)
          .set({
            title: String(payload.title),
            subtitle: String(payload.subtitle),
            category: String(payload.category),
            status: String(payload.status),
            imageUrl: String(payload.imageUrl),
            description: String(payload.description),
            objectives: parseLines(payload.objectives),
            activities: parseLines(payload.activities),
            participationInfo: String(payload.participationInfo),
            location: String(payload.location),
            sortOrder: Number(payload.sortOrder || 0),
          })
          .where(eq(campaigns.id, Number(id)));
      } else if (action === "delete" && id) {
        await db.delete(campaigns).where(eq(campaigns.id, Number(id)));
      }
    } else if (resource === "events") {
      if (action === "create") {
        await db.insert(events).values({
          title: String(payload.title),
          category: String(payload.category || "Workshop & Seminar"),
          eventType: String(payload.eventType || "upcoming"),
          eventDate: String(payload.eventDate || "Schedule Announced Soon"),
          location: String(payload.location || "Patna, Bihar"),
          description: String(payload.description),
          imageUrl: String(
            payload.imageUrl ||
              "https://images.pexels.com/photos/40259557/pexels-photo-40259557.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          ),
          isFeatured: Boolean(payload.isFeatured),
        });
      } else if (action === "update" && id) {
        await db
          .update(events)
          .set({
            title: String(payload.title),
            category: String(payload.category),
            eventType: String(payload.eventType),
            eventDate: String(payload.eventDate),
            location: String(payload.location),
            description: String(payload.description),
            imageUrl: String(payload.imageUrl),
            isFeatured: Boolean(payload.isFeatured),
          })
          .where(eq(events.id, Number(id)));
      } else if (action === "delete" && id) {
        await db.delete(events).where(eq(events.id, Number(id)));
      }
    } else if (resource === "gallery") {
      if (action === "create") {
        await db.insert(galleryItems).values({
          title: String(payload.title),
          eventName: String(payload.eventName || "Advocate of JSD Council Activity"),
          category: String(payload.category || "Educational Activities"),
          mediaType: String(payload.mediaType || "image"),
          mediaUrl: String(payload.mediaUrl),
          thumbnailUrl: payload.thumbnailUrl ? String(payload.thumbnailUrl) : String(payload.mediaUrl),
          eventDate: String(payload.eventDate || "2026"),
          description: String(payload.description || ""),
        });
      } else if (action === "delete" && id) {
        await db.delete(galleryItems).where(eq(galleryItems.id, Number(id)));
      }
    } else if (resource === "transparency") {
      if (action === "create") {
        await db.insert(transparencyDocuments).values({
          title: String(payload.title),
          category: String(payload.category || "Activity Reports"),
          financialYear: String(payload.financialYear || "2025-26"),
          description: String(payload.description || ""),
          referenceNote: String(payload.referenceNote || ""),
          fileUrl: payload.fileUrl ? String(payload.fileUrl) : null,
          fileName: payload.fileName ? String(payload.fileName) : null,
          sortOrder: Number(payload.sortOrder || 20),
          uploadedAt: payload.fileUrl ? new Date() : null,
        });
      } else if (action === "update" && id) {
        await db
          .update(transparencyDocuments)
          .set({
            title: String(payload.title),
            category: String(payload.category),
            financialYear: String(payload.financialYear),
            description: String(payload.description),
            referenceNote: String(payload.referenceNote),
            fileUrl: payload.fileUrl ? String(payload.fileUrl) : null,
            fileName: payload.fileName ? String(payload.fileName) : null,
            uploadedAt: payload.fileUrl ? new Date() : null,
          })
          .where(eq(transparencyDocuments.id, Number(id)));
      } else if (action === "delete" && id) {
        await db
          .delete(transparencyDocuments)
          .where(eq(transparencyDocuments.id, Number(id)));
      }
    } else if (resource === "faqs") {
      if (action === "create") {
        await db.insert(faqs).values({
          category: String(payload.category || "General"),
          question: String(payload.question),
          answer: String(payload.answer),
          sortOrder: Number(payload.sortOrder || 20),
          isPublished: payload.isPublished !== false,
        });
      } else if (action === "update" && id) {
        await db
          .update(faqs)
          .set({
            category: String(payload.category),
            question: String(payload.question),
            answer: String(payload.answer),
            sortOrder: Number(payload.sortOrder || 0),
            isPublished: Boolean(payload.isPublished),
          })
          .where(eq(faqs.id, Number(id)));
      } else if (action === "delete" && id) {
        await db.delete(faqs).where(eq(faqs.id, Number(id)));
      }
    } else if (resource === "testimonials") {
      if (action === "create") {
        await db.insert(testimonials).values({
          name: String(payload.name),
          role: String(payload.role || "Volunteer"),
          location: String(payload.location || "Bihar, India"),
          quote: String(payload.quote),
          isVerified: true,
        });
      } else if (action === "delete" && id) {
        await db.delete(testimonials).where(eq(testimonials.id, Number(id)));
      }
    } else if (resource === "messages") {
      if (action === "markRead" && id) {
        await db
          .update(contactMessages)
          .set({ status: "read" })
          .where(eq(contactMessages.id, Number(id)));
      } else if (action === "delete" && id) {
        await db.delete(contactMessages).where(eq(contactMessages.id, Number(id)));
      }
    } else {
      return NextResponse.json({ error: "Unsupported CMS action." }, { status: 400 });
    }

    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("CMS action error:", error);
    return NextResponse.json(
      { error: "Failed to process administrator update." },
      { status: 500 }
    );
  }
}
