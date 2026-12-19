import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EventsGalleryClient from "@/components/EventsGalleryClient";
import { getEvents, getGalleryItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events & Gallery",
  description:
    "Event, activity and media records supplied by Advocate of JSD Council (N.P.O.).",
};

export default async function EventsGalleryPage() {
  const [allEvents, allGallery] = await Promise.all([
    getEvents(),
    getGalleryItems(),
  ]);

  return (
    <div className="bg-white">
      <PageHeader
        badge="Event and Media Records"
        hindiTag="जन संवाद एवं गतिविधियां"
        title="Events & Gallery"
        subtitle="The supplied documents do not include dated events, activity photographs or video recordings. This page displays records when the Council provides them."
        breadcrumbs={[{ label: "Events & Gallery" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <EventsGalleryClient events={allEvents} gallery={allGallery} />
      </div>
    </div>
  );
}
