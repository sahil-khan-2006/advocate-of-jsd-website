"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Video,
  Image as ImageIcon,
  UserPlus,
} from "lucide-react";
import type { OrgEvent, GalleryItem } from "@/db/schema";
import ShareButtons from "./ShareButtons";

function toEmbedVideoUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${u.searchParams.get("v")}`;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed${u.pathname}`;
    }
    return null;
  } catch {
    return null;
  }
}

export default function EventsGalleryClient({
  events,
  gallery,
}: {
  events: OrgEvent[];
  gallery: GalleryItem[];
}) {
  const [eventTab, setEventTab] = useState<"upcoming" | "past" | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const imageItems = gallery.filter((g) => g.mediaType === "image");
  const videoItems = gallery.filter((g) => g.mediaType === "video");

  const categories = [
    "All",
    "Educational Activities",
    "Workshops & Seminars",
    "Social Awareness Programmes",
    "Community Engagement",
  ];

  const filteredImages =
    selectedCategory === "All"
      ? imageItems
      : imageItems.filter((img) => img.category === selectedCategory);

  const filteredEvents =
    eventTab === "all"
      ? events
      : events.filter((ev) => ev.eventType === eventTab);

  const currentLightboxItem =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <div className="space-y-20">
      {/* ==================== 1. EVENTS SECTION (UPCOMING & PAST) ==================== */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0d6e26]">
              Workshops, Seminars &amp; Community Schedules
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-serif font-bold text-[#0b1f4d]">
              Upcoming &amp; Past Events
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All Events" },
              { key: "upcoming", label: "Upcoming Events" },
              { key: "past", label: "Past Activities" },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setEventTab(t.key as "all" | "upcoming" | "past")}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  eventTab === t.key
                    ? "bg-[#0b1f4d] text-[#f5d98e]"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredEvents.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
            >
              <div className="relative h-52 bg-slate-100">
                <img
                  src={ev.imageUrl}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                      ev.eventType === "upcoming"
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-800 text-slate-200"
                    }`}
                  >
                    {ev.eventType}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0b1f4d]/90 text-[#f5d98e]">
                    {ev.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#b8861b]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ev.eventDate}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-serif font-bold text-[#0b1f4d]">
                    {ev.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {ev.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#df6912]" />
                      {ev.location}
                    </span>
                    {ev.eventType === "upcoming" && (
                      <Link
                        href="/internship"
                        className="inline-flex items-center gap-1 font-bold text-[#0d6e26] hover:underline"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Register
                      </Link>
                    )}
                  </div>
                  <ShareButtons title={ev.title} path="/events-gallery" compact />
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredEvents.length === 0 && <p className="mt-5 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">The supplied documents do not include dated event or activity records.</p>}
      </section>

      {/* ==================== 2. PHOTOGRAPH GALLERY WITH LIGHTBOX ==================== */}
      <section className="pt-12 border-t border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#b8861b]">
              <ImageIcon className="w-3.5 h-3.5" />
              Visual Archive &amp; Thematic Highlights
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-serif font-bold text-[#0b1f4d]">
              Photograph Gallery
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Filter by programme theme and click any photograph to inspect in full-screen lightbox view.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0b1f4d] text-[#f5d98e] border-[#0b1f4d]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#0b1f4d]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg transition"
            >
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                  src={item.mediaUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-[#06122e]/0 group-hover:bg-[#06122e]/45 transition flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#0b1f4d] text-xs font-bold shadow">
                    <ZoomIn className="w-4 h-4" />
                    Enlarge Photo
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#06122e]/85 text-[#f5d98e]">
                  {item.category}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span className="text-[#0d6e26]">{item.eventName}</span>
                  <span>{item.eventDate}</span>
                </div>
                <h3 className="mt-1 text-base font-serif font-bold text-[#0b1f4d]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {filteredImages.length === 0 && <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-600">No event photographs are included in the supplied documents.</p>}
      </section>

      {/* ==================== 3. VIDEO GALLERY SECTION ==================== */}
      <section className="pt-12 border-t border-slate-200">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#df6912]">
            <Video className="w-3.5 h-3.5" />
            Multimedia &amp; Field Talks
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-serif font-bold text-[#0b1f4d]">
            Video Gallery
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Official seminars, awareness talks, and community event recordings uploaded by the Council.
          </p>
        </div>

        {videoItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videoItems.map((vid) => {
              const ytEmbed = toEmbedVideoUrl(vid.mediaUrl);
              return (
                <div
                  key={vid.id}
                  className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs"
                >
                  <div className="aspect-video bg-slate-900">
                    {ytEmbed ? (
                      <iframe
                        src={ytEmbed}
                        title={vid.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        src={vid.mediaUrl}
                        controls
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-[#0d6e26]">{vid.eventName}</span>
                      <span>{vid.eventDate}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-serif font-bold text-[#0b1f4d]">
                      {vid.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{vid.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-10 text-center">
            <Video className="w-9 h-9 text-[#b8861b] mx-auto mb-3" />
            <h3 className="text-base font-serif font-bold text-[#0b1f4d]">
              No video records are included in the supplied documents</h3>
            <p className="mt-1.5 text-sm text-slate-600 max-w-xl mx-auto">
              This gallery will display recordings when the Council provides them.
            </p>
          </div>
        )}
      </section>

      {/* ==================== LIGHTBOX MODAL ==================== */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#06122e] text-white rounded-2xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white transition cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={currentLightboxItem.mediaUrl}
                alt={currentLightboxItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredImages.length) %
                          filteredImages.length
                      )
                    }
                    className="absolute left-3 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredImages.length)
                    }
                    className="absolute right-3 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#f5d98e]">
                  {currentLightboxItem.eventName} • {currentLightboxItem.eventDate}
                </p>
                <h3 className="mt-1 text-lg font-serif font-bold text-white">
                  {currentLightboxItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">
                  {currentLightboxItem.description}
                </p>
              </div>
              <span className="text-xs text-slate-400 shrink-0">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
