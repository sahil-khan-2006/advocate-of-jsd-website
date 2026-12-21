import React from "react";
import type { Metadata } from "next";
import {
  Mail,
  MessageCircle,
  MapPin,
  Globe,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { getSocialPlatforms } from "@/components/SocialMediaIcons";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Advocate of JSD Council in Saharsa and Patna, Bihar, by email or WhatsApp.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const socials = getSocialPlatforms(settings);
  const whatsappClean = settings.whatsapp.replace(/[^0-9]/g, "");

  return (
    <div className="bg-white">
      <PageHeader
        badge="Reach Our Coordination Desk"
        title="Contact Advocate of JSD Council"
        subtitle="Connect with our registered offices in Patna and Saharsa, Bihar for programme participation, educational collaboration, legal awareness workshops, or general enquiries."
        breadcrumbs={[{ label: "Contact Us" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${settings.email}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#d4a024] hover:bg-[#c3901b] text-[#06122e] font-bold text-sm transition shadow-md"
          >
            <Mail className="w-4 h-4" />
            Email: {settings.email}
          </a>
          <a
            href={`https://wa.me/${whatsappClean}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0d6e26] hover:bg-[#0a591e] text-white font-bold text-sm transition shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp: {settings.whatsapp}
          </a>
        </div>
      </PageHeader>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Direct Contact Details & Office Enquiry Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#0b1f4d] text-white p-7 sm:p-8 shadow-lg space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#f5d98e]">
                    Official Channels
                  </span>
                  <h2 className="mt-1 text-2xl font-serif font-bold">
                    Organizational Contact Information
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#d4a024]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                        Official Email Address
                      </p>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-base font-bold text-white hover:text-[#f5d98e] break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                        Official WhatsApp Helpline
                      </p>
                      <a
                        href={`https://wa.me/${whatsappClean}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-white hover:text-emerald-300 inline-flex items-center gap-1"
                      >
                        {settings.whatsapp}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#df6912]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                        Registered Offices
                      </p>
                      <p className="text-base font-bold text-white">
                        {settings.registeredOffices}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                        Official Website
                      </p>
                      <p className="text-base font-bold text-white">
                        {settings.website}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Functional Action Buttons */}
                <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#d4a024] hover:bg-[#c3901b] text-[#06122e] font-bold text-xs sm:text-sm transition"
                  >
                    <Mail className="w-4 h-4" />
                    Send Email
                  </a>
                  <a
                    href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                      "Namaste Advocate of JSD Council, I am reaching out via your official website."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-slate-950 font-bold text-xs sm:text-sm transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Office Enquiry Information */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-[#0b1f4d] font-serif font-bold text-base">
                  <Clock className="w-5 h-5 text-[#b8861b]" />
                  Office Enquiry &amp; Appointment Guidelines
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  The supplied documents list offices in Patna and Saharsa but do not state office hours. Please contact the Council before planning an in-person visit.
                </p>
              </div>
            </div>

            {/* Official enquiry form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0d6e26]">Official Enquiry Form</span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#0b1f4d]">Send an official enquiry</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">Use the Council’s official form for programme, partnership, and general enquiries.</p>
                <a className="mt-6 inline-flex rounded-xl bg-[#0b1f4d] px-5 py-3 text-sm font-bold text-white" href="https://docs.google.com/forms/d/e/1FAIpQLSewt0oz1HF5aGN8_Tcbij5wh3tw5v1WS5UArK4oGaFKpdWGgQ/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">Open official enquiry form</a>
              </div>
            </div>
          </div>

          {/* ==================== REGISTERED OFFICES & GOOGLE MAPS ==================== */}
          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0d6e26]">
                Office Locations
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-serif font-bold text-[#0b1f4d]">
                Registered Offices — Patna &amp; Saharsa, Bihar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Patna Map */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs">
                <div className="p-5 border-b border-slate-100">
                  <h3 className="text-lg font-serif font-bold text-[#0b1f4d]">
                    Patna Office — Bihar, India
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {settings.patnaAddress}
                  </p>
                </div>
                <div className="h-64 bg-slate-100">
                  <iframe
                    title="Advocate of JSD Council — Patna, Bihar Location Map"
                    src="https://www.google.com/maps?q=Patna,+Bihar,+India&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Saharsa Map */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs">
                <div className="p-5 border-b border-slate-100">
                  <h3 className="text-lg font-serif font-bold text-[#0b1f4d]">
                    Saharsa Office — Bihar, India
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {settings.saharsaAddress}
                  </p>
                </div>
                <div className="h-64 bg-slate-100">
                  <iframe
                    title="Advocate of JSD Council — Saharsa, Bihar Location Map"
                    src="https://www.google.com/maps?q=Saharsa,+Bihar,+India&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ==================== SOCIAL MEDIA CONNECTION HUB ==================== */}
          <div className="mt-20 rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b8861b]">
                Follow JSD</span>
              <h2 className="mt-2 text-2xl font-serif font-bold text-[#0b1f4d]">
                Connect on Social Media
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Follow Advocate of JSD Council on our social channels.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              {socials.map((soc) => (
                <a
                  key={soc.key}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#0b1f4d] hover:shadow-md transition flex flex-col items-center text-center gap-2"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0b1f4d]/5 text-[#0b1f4d] group-hover:bg-[#0b1f4d] group-hover:text-[#f5d98e] flex items-center justify-center transition">
                    {soc.icon}
                  </div>
                  <span className="text-xs font-bold text-[#0b1f4d]">{soc.name}</span>
                  <span className="text-[10px] text-slate-400">
                    {soc.name === "WhatsApp" ? "Contact channel" : "Active Link"}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
