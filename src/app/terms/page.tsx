import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Website Information",
  description: "Contact details and source limitations for the Advocate of JSD Council website.",
};

export default async function TermsPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Website Information" title="Website Terms" subtitle="The supplied JSD Council documents do not contain website terms of use." breadcrumbs={[{ label: "Website Terms" }]} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="font-serif text-xl font-bold text-[#0b1f4d]">Contact the Council</h2>
          <p className="mt-3 leading-relaxed text-slate-700">The documents supplied for this website update contain organization identifiers, director details and an internship curriculum. They do not state website terms, intellectual-property rules, or contractual conditions. Contact the Council with questions about website material or programme participation.</p>
          <p className="mt-4 text-sm text-slate-700"><a className="font-semibold underline" href={`mailto:${settings.email}`}>{settings.email}</a></p>
        </div>
      </section>
    </div>
  );
}
