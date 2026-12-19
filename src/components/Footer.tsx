"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Send, ShieldCheck, ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/db/schema";
import { getSocialPlatforms } from "./SocialMediaIcons";

export default function Footer({ settings }: { settings: SiteSettings }) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subStatus, setSubStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    msg: string;
  }>({ type: "idle", msg: "" });

  const socials = getSocialPlatforms(settings);
  const whatsappClean = settings.whatsapp.replace(/[^0-9]/g, "");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubStatus({ type: "loading", msg: "" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubStatus({
          type: "error",
          msg: data.error || "Unable to subscribe right now.",
        });
      } else {
        setSubStatus({
          type: "success",
          msg: data.message || "Subscribed successfully!",
        });
        setNewsletterEmail("");
      }
    } catch {
      setSubStatus({
        type: "error",
        msg: "Network error. Please try again.",
      });
    }
  };

  return (
    <footer className="bg-[#06122e] text-slate-300 border-t-4 border-[#d4a024]">
      {/* Newsletter & Civic Updates Strip */}
      <div className="border-b border-white/10 bg-[#0b1f4d]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#f5d98e]">
              Stay Informed</span>
            <h3 className="mt-1 text-xl font-serif font-bold text-white">
              Subscribe to Council Updates
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Subscribe to receive updates when the Council publishes them.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#d4a024] min-w-[260px]"
            />
            <button
              type="submit"
              disabled={subStatus.type === "loading"}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4a024] hover:bg-[#c3901b] text-[#06122e] font-bold text-sm transition cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {subStatus.type === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        </div>
        {subStatus.msg && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
            <p
              className={`text-xs font-medium ${
                subStatus.type === "success" ? "text-emerald-400" : "text-amber-300"
              }`}
            >
              {subStatus.msg}
            </p>
          </div>
        )}
      </div>

      {/* Main 4-Column Institutional Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 – Organization */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-[72px] bg-white rounded-xl p-1.5 shrink-0 shadow-md">
                <img
                  src="/images/jsd-logo.jpeg"
                  alt="Advocate of JSD Council Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="text-base font-serif font-bold text-white leading-snug">
                  {settings.orgName}
                </h2>
                <p className="text-xs font-bold text-emerald-400 mt-0.5">
                  {settings.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed">
              Section 8 company. The supplied internship manual lists work beginning in 2012 and registration details for the Council.
            </p>

            <div className="pt-1 space-y-1">
              <p className="text-sm font-bold text-[#f5d98e]">
                &ldquo;{settings.hindiSlogan}&rdquo;
              </p>
              <p className="text-xs italic text-slate-400">
                {settings.englishSlogan}
              </p>
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f5d98e] mb-4 pb-2 border-b border-white/10">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Programmes", href: "/programmes" },
                { label: "Campaigns", href: "/campaigns" },
                { label: "Events & Gallery", href: "/events-gallery" },
                { label: "Internship / Join Us", href: "/internship" },
                { label: "Donation", href: "/donation" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#f5d98e] transition"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4a024]/70" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f5d98e] mb-4 pb-2 border-b border-white/10">
              Resources & Governance
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Transparency & Reports", href: "/transparency" },
                { label: "Frequently Asked Questions (FAQs)", href: "/faqs" },
                { label: "Contact Us", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#f5d98e] transition"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5d98e] hover:underline"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Administrator CMS Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 – Connect With Us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f5d98e] mb-4 pb-2 border-b border-white/10">
              Connect With Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#df6912] shrink-0 mt-1" />
                <span>
                  <strong className="text-white block text-xs uppercase tracking-wide">
                    Registered Offices
                  </strong>
                  {settings.registeredOffices}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#d4a024] shrink-0 mt-1" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#f5d98e] transition break-all"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <a
                  href={`https://wa.me/${whatsappClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition inline-flex items-center gap-1"
                >
                  WhatsApp: {settings.whatsapp}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span>{settings.website}</span>
              </li>
            </ul>

            {/* Social Media Icons */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Official Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {socials.map((soc) => (
                  <a
                    key={soc.key}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${soc.name}${soc.isPlaceholder ? " (Placeholder link)" : ""}`}
                    title={
                      soc.isPlaceholder
                        ? `${soc.name} — Official URL configurable in Admin CMS`
                        : `Connect on ${soc.name}`
                    }
                    className={`w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-slate-200 transition ${soc.bgHover}`}
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#040c20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Advocate of JSD Council (N.P.O.). All Rights Reserved.</p>
          <p className="text-slate-400">जन Save the Democracy | Bihar, India</p>
        </div>
      </div>
    </footer>
  );
}
