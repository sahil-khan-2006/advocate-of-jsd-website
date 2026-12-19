import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FaqAccordionClient from "@/components/FaqAccordionClient";
import { getFaqs, getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs)",
  description:
    "Find answers to common questions about Advocate of JSD Council (N.P.O.), programmes, campaigns, internships, volunteering, donations, and registered offices.",
};

export default async function FaqsPage() {
  const [allFaqs, settings] = await Promise.all([getFaqs(), getSiteSettings()]);
  const whatsappClean = settings.whatsapp.replace(/[^0-9]/g, "");

  return (
    <div className="bg-white">
      <PageHeader
        badge="Help & Information Centre"
        title="Frequently Asked Questions (FAQs)"
        subtitle="Clear, transparent answers regarding our Section 8 organization, council programmes, campaigns, internships, volunteering, donations, and coordination offices."
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordionClient faqs={allFaqs} />

          {/* Still Have Questions Box */}
          <div className="mt-16 rounded-3xl bg-[#0b1f4d] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border-b-4 border-[#d4a024]">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold">
                Still Have a Question?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 max-w-xl">
                Reach out directly to our coordination offices in Patna &amp; Saharsa via official email, WhatsApp, or our Contact Us form.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#d4a024] hover:bg-[#c3901b] text-[#06122e] font-bold text-sm transition"
              >
                <Mail className="w-4 h-4" />
                Contact Us Page
              </Link>
              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0d6e26] hover:bg-[#0a591e] text-white font-semibold text-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
