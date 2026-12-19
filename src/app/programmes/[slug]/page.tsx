import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getProgrammeBySlug } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  return programme ? { title: programme.title, description: programme.shortDescription } : { title: "Project Not Found" };
}

export default async function ProgrammeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) notFound();

  return (
    <div className="bg-white">
      <PageHeader badge="JSD Internship Curriculum" title={programme.title} subtitle={programme.shortDescription} breadcrumbs={[{ label: "Project Tracks", href: "/programmes" }, { label: programme.title }]} />
      <section className="mx-auto max-w-4xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
        <div><h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Curriculum overview</h2><p className="mt-3 leading-relaxed text-slate-700">{programme.fullDescription}</p></div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div><h3 className="font-serif text-xl font-bold text-[#0b1f4d]">Objectives</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">{programme.objectives.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h3 className="font-serif text-xl font-bold text-[#0b1f4d]">Core areas listed in the manual</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">{programme.activities.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <p className="rounded-xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">The supplied manual does not publish current cohort dates or application terms. <Link href="/internship" className="font-semibold underline">See the internship structure</Link> or <Link href="/contact" className="font-semibold underline">contact the Council</Link> to ask about current availability.</p>
        <Link href="/programmes" className="inline-flex font-semibold text-[#0b1f4d] underline">Back to all project tracks</Link>
      </section>
    </div>
  );
}
