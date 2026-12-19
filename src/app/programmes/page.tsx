import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getProgrammes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Internship Project Tracks",
  description: "The three major project tracks documented in the JSD Internship Curriculum & Training Manual.",
};

export default async function ProgrammesPage() {
  const programmes = await getProgrammes();
  return (
    <div className="bg-white">
      <PageHeader badge="Jan Save the Democracy (JSD)" title="Three Key Pillars" subtitle="JSD works through Employment with Social Service, Read and Teach, and Learn and Lead." breadcrumbs={[{ label: "Project Tracks" }]} />
      <section className="mx-auto max-w-6xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
        {programmes.map((programme, index) => (
          <article key={programme.id} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Curriculum project 0{index + 1}</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0b1f4d]">{programme.title}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">{programme.fullDescription}</p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div><h3 className="text-sm font-bold text-[#0b1f4d]">Objectives</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">{programme.objectives.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3 className="text-sm font-bold text-[#0b1f4d]">Core areas listed in the manual</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">{programme.activities.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <Link href={`/programmes/${programme.slug}`} className="mt-6 inline-flex rounded-lg bg-[#0b1f4d] px-4 py-2.5 text-sm font-semibold text-white">View track details</Link>
          </article>
        ))}
      </section>
    </div>
  );
}
