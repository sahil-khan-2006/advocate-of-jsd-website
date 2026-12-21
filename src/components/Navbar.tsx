"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Heart,
  UserPlus,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { SiteSettings } from "@/db/schema";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Events & Gallery", href: "/events-gallery" },
  { label: "Internship / Join Us", href: "/internship" },
  { label: "Donation", href: "/donation" },
  { label: "Transparency & Reports", href: "/transparency" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappClean = settings.whatsapp.replace(/[^0-9]/g, "");

  return (
    <>
      {/* Top Institutional Announcement & Contact Bar */}
      <div className="bg-[#06122e] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-[#d4a024] shrink-0" />
            <span className="font-medium text-[#f5d98e] truncate">
              {settings.announcementActive
                ? settings.announcementText
                : `${settings.orgName} — ${settings.tagline}`}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 shrink-0 text-slate-300">
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#f5d98e] transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#d4a024]" />
              {settings.email}
            </a>
            <a
              href={`https://wa.me/${whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {settings.whatsapp}
            </a>
            <span className="hidden xl:inline-flex items-center gap-1 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#df6912]" />
              {settings.registeredOffices}
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[#f5d98e] transition"
            >
              <ShieldCheck className="w-3 h-3" />
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Indian Tricolor & Gold Accent Hairline */}
      <div className="h-1 w-full tricolor-accent-bar" />

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        {/* Brand + Action Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 gap-4">
            {/* Left: Official Organization Logo + Identity */}
            <Link
              href="/"
              className="flex items-center gap-3 sm:gap-3.5 group min-w-0"
              onClick={() => setMobileOpen(false)}
            >
              <div className="relative shrink-0 w-11 h-16 sm:w-12 sm:h-[70px] flex items-center justify-center">
                <img
                  src="/images/jsd-logo.jpeg"
                  alt="Advocate of JSD Council (N.P.O.) — जन SAVE THE DEMOCRACY Official Logo"
                  className="w-full h-full object-contain drop-shadow-sm group-hover:scale-[1.03] transition-transform"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm sm:text-lg lg:text-xl font-serif font-bold text-[#0b1f4d] tracking-tight leading-snug truncate">
                    {settings.orgName}
                  </span>
                  <span className="hidden md:inline-flex items-center px-2 py-0.5 text-[11px] font-semibold rounded bg-[#fbf3dc] text-[#8a610c] border border-[#d4a024]/40">
                    Section 8 N.P.O.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs sm:text-sm">
                  <span className="font-bold text-[#0d6e26] tracking-wide">
                    {settings.tagline}
                  </span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span className="hidden sm:inline font-semibold text-[#df6912]">
                    {settings.hindiSlogan}
                  </span>
                </div>
              </div>
            </Link>

            {/* Right: Prominent CTA Buttons & Mobile Menu Trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="https://chat.whatsapp.com/HH9HR6s79NlLoHXOhaLtMS"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border-2 border-[#0b1f4d] text-[#0b1f4d] hover:bg-[#0b1f4d] hover:text-white transition shadow-xs"
              >
                <UserPlus className="w-4 h-4" />
                Join Us
              </Link>
              <a href="https://script.google.com/macros/s/AKfycbyoTgFgQ9hz81NzEAkZNVHRXHmPvKOwE4-kHhqfoS6V-ThDbtvVm8JMFFqxHYre2hP0/exec" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border-2 border-[#0b1f4d] text-[#0b1f4d] hover:bg-[#0b1f4d] hover:text-white transition">Registration</a>
              <Link
                href="/donation"
                className="hidden xs:inline-flex sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-[#d4a024] to-[#b8861b] text-[#06122e] hover:from-[#dfad31] hover:to-[#c99524] transition shadow-sm"
              >
                <Heart className="w-4 h-4 fill-[#06122e]" />
                Donate Now
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-slate-200 text-[#0b1f4d] hover:bg-slate-100 transition"
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Dedicated Navigation Bar (All 10 Pages cleanly spaced) */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:block bg-[#0b1f4d] text-white border-t border-[#133170]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-between">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`relative inline-block px-3 py-3 text-[13px] xl:text-sm font-medium tracking-wide transition ${
                        isActive
                          ? "text-[#f5d98e] font-semibold bg-white/10"
                          : "text-slate-100 hover:text-[#f5d98e] hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4a024]" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Mobile / Tablet Responsive Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl max-h-[82vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#0b1f4d] text-[#f5d98e]"
                        : "text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#d4a024]" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-4 mt-3 border-t border-slate-200 grid grid-cols-2 gap-3">
                <Link
                  href="https://chat.whatsapp.com/HH9HR6s79NlLoHXOhaLtMS"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold border-2 border-[#0b1f4d] text-[#0b1f4d] hover:bg-[#0b1f4d] hover:text-white transition"
                >
                  <UserPlus className="w-4 h-4" />
                  Join Us
                </Link>
                <a href="https://script.google.com/macros/s/AKfycbyoTgFgQ9hz81NzEAkZNVHRXHmPvKOwE4-kHhqfoS6V-ThDbtvVm8JMFFqxHYre2hP0/exec" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-xs font-semibold border-2 border-[#0b1f4d] text-[#0b1f4d] hover:bg-[#0b1f4d] hover:text-white transition">Registration</a>
                <Link
                  href="/donation"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-bold bg-[#d4a024] text-[#06122e] hover:bg-[#c3901b] transition"
                >
                  <Heart className="w-4 h-4 fill-[#06122e]" />
                  Donate Now
                </Link>
              </div>

              <div className="pt-3 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
                <a href={`mailto:${settings.email}`} className="hover:text-[#0b1f4d]">
                  {settings.email}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#0b1f4d] font-semibold underline"
                >
                  Administrator Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
