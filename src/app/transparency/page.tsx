import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Registration Details",
  description: "Registration identifiers and statuses listed in the JSD Internship Curriculum & Training Manual.",
};

export default async function TransparencyPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Organization Information" title="Registration Details" subtitle="These identifiers and statuses are reproduced from the supplied JSD Internship Curriculum & Training Manual. They are presented as document-listed details, not as an independent verification." breadcrumbs={[{ label: "Transparency & Reports" }]} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {settings.registrationRecords.map((record) => (
            <article key={record.key} className="rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{record.label}</p>
              <p className="mt-2 break-words font-semibold text-[#0b1f4d]">{record.value}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{record.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-slate-50 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Reports and certificates</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700">The two supplied documents contain the training curriculum, organization identifiers and constitution content. They do not provide annual reports, audited statements, activity reports or standalone certificates for download on this website.</p>
          <p className="mt-3 text-sm text-slate-700">For questions about these details, contact <a className="font-semibold underline" href={`mailto:${settings.email}`}>{settings.email}</a>.</p>
        </div>
      </section>
    </div>
  );
}
