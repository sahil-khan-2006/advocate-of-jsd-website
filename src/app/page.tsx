import React from "react";
import Link from "next/link";
import { getProgrammes, getSiteSettings } from "@/lib/data";

export default async function HomePage() {
  const [settings, programmes] = await Promise.all([getSiteSettings(), getProgrammes()]);
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#0b1f4d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5d98e]">{settings.tagline}</p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-6xl">जन Save the Democracy</h1>
          <p className="mt-3 text-lg font-semibold text-[#f5d98e]">Advocate of JSD Council (N.P.O.)</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-200">Social Development with Justice. JSD connects social service, digital public participation, skill development and local entrepreneurship through Read and Teach, Learn and Lead, and Employment with Social Service.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/programmes" className="rounded-xl bg-[#d4a024] px-5 py-3 font-bold text-[#06122e]">Explore project tracks</Link>
            <Link href="/internship" className="rounded-xl border border-white/40 px-5 py-3 font-bold text-white">Internship curriculum</Link>
            <a href="https://docs.google.com/document/d/1hh2z3qQWMxDrMJ1u-bFW9wFXAGeuF2S6/edit?usp=drivesdk&ouid=105491214446675845296&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/40 px-5 py-3 font-bold text-white">Constitution of JSD Council</a>
            <a href="https://docs.google.com/document/d/1K-anWUOtAUcoJs3REL-neWk1jiYruB6i/edit?usp=drivesdk&ouid=105491214446675845296&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/40 px-5 py-3 font-bold text-white">JSD Internship Manual</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">JSD's three key pillars</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0b1f4d]">Programmes for inclusive development</h2>
          <p className="mt-3 leading-relaxed text-slate-600">Explore the three pillars and the internship curriculum for training, practical work, fieldwork, research, reporting and assessment.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {programmes.map((programme) => (
            <article key={programme.id} className="rounded-2xl border border-slate-200 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8a610c]">Curriculum track</p>
              <h3 className="mt-2 font-serif text-xl font-bold text-[#0b1f4d]">{programme.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{programme.shortDescription}</p>
              <Link className="mt-5 inline-block text-sm font-bold text-[#0b1f4d] underline" href={`/programmes/${programme.slug}`}>View track</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Organization details</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0b1f4d]">Advocate of JSD Council (N.P.O.)</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">Section 8 company. The supplied manual lists N.P.O. Registration No. 130935 and CIN {" "}<span className="font-semibold">U85300BR2021NPL055390</span>.</p>
            <p className="mt-2 text-sm text-slate-600">Registered offices: {settings.registeredOffices}.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-serif text-xl font-bold text-[#0b1f4d]">Contact</h3>
            <p className="mt-3 text-sm text-slate-700">Email: <a className="underline" href={`mailto:${settings.email}`}>{settings.email}</a></p>
            <p className="mt-1 text-sm text-slate-700">WhatsApp: <a className="underline" href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}>{settings.whatsapp}</a></p>
            <Link href="/transparency" className="mt-4 inline-block text-sm font-bold text-[#0b1f4d] underline">View listed registration details</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
