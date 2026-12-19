import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CampaignsClient from "@/components/CampaignsClient";
import { getCampaigns } from "@/lib/data";

export const metadata: Metadata = {
  title: "Curriculum Projects",
  description: "The three major project tracks listed in the JSD Internship Curriculum & Training Manual.",
};

export default async function CampaignsPage() {
  const projects = await getCampaigns();
  return (
    <div className="bg-white">
      <PageHeader
        badge="JSD Internship Curriculum"
        title="Three Major Project Tracks"
        subtitle="JSD's three pillars are Employment with Social Service, Read and Teach, and Learn and Lead. Current dates and openings are not specified here."
        breadcrumbs={[{ label: "Project Tracks" }]}
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CampaignsClient campaigns={projects} />
        </div>
      </section>
    </div>
  );
}
