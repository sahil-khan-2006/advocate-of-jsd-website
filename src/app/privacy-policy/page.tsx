import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Information",
  description: "Contact details for privacy questions about the Advocate of JSD Council website.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Website Information" title="Privacy Information" subtitle="The supplied JSD Council documents do not contain a website privacy policy." breadcrumbs={[{ label: "Privacy Information" }]} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="font-serif text-xl font-bold text-[#0b1f4d]">Privacy enquiries</h2>
          <p className="mt-3 leading-relaxed text-slate-700">The two supplied source documents describe the organization and internship curriculum; they do not set out how this website handles personal information. For questions about information submitted through this website, contact the Council directly.</p>
          <p className="mt-4 text-sm text-slate-700"><a className="font-semibold underline" href={`mailto:${settings.email}`}>{settings.email}</a></p>
        </div>
      </section>
    </div>
  );
}
