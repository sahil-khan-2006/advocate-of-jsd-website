import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Donation Information",
  description: "Donate to Advocate of JSD Council using the UPI QR code.",
};

export default async function DonationPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Support JSD" title="Donate to Advocate of JSD Council" subtitle="Scan the UPI QR code below to make a donation." breadcrumbs={[{ label: "Donation" }]} />
      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">UPI QR Code</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Scan this QR code with your UPI app to make a donation.</p>
          <div className="mx-auto mt-6 w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white">
            <Image src="/images/QR.jpeg" alt="Advocate of JSD Council UPI donation QR code" width={614} height={611} className="h-auto w-full" priority />
          </div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Donation enquiries</h2>
          <p className="mt-3 leading-relaxed text-slate-700">For questions about donating, contact the Council using the official channels below.</p>
          <div className="mt-6 space-y-2 text-sm text-slate-700"><p>Email: <a className="font-semibold underline" href={`mailto:${settings.email}`}>{settings.email}</a></p><p>WhatsApp: <a className="font-semibold underline" href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}>{settings.whatsapp}</a></p></div>
        </div>
      </section>
    </div>
  );
}
