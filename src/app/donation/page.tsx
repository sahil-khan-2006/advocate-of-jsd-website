import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Donation Information",
  description: "Donation approval status listed in the JSD Internship Curriculum & Training Manual.",
};

export default async function DonationPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Organization Status" title="Donation Information" subtitle="Please check the approval status listed in the Council’s supplied training manual before making any contribution." breadcrumbs={[{ label: "Donation" }]} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-900">Status in supplied manual: In process</p>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#0b1f4d]">Donation approval is listed as in process</h2>
          <p className="mt-3 leading-relaxed text-slate-700">The JSD Internship Curriculum &amp; Training Manual lists donation approval as “In Process.” This website therefore does not provide payment instructions or accept donation registrations. Contact the Council directly to ask whether the status has changed.</p>
          <div className="mt-6 space-y-2 text-sm text-slate-700"><p>Email: <a className="font-semibold underline" href={`mailto:${settings.email}`}>{settings.email}</a></p><p>WhatsApp: <a className="font-semibold underline" href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}>{settings.whatsapp}</a></p></div>
        </div>
      </section>
    </div>
  );
}
