import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Internship Curriculum",
  description: "Internship stages, project tracks, training schedule and evaluation structure listed in the JSD training manual.",
};

const stages = [
  { name: "Registration and professional preparation", detail: "The manual identifies registration and professional preparation as the first stage." },
  { name: "Orientation and field internship", detail: "The manual lists a 120-hour internship at the fifth-semester stage." },
  { name: "Advanced research and project", detail: "The manual lists a 360-hour advanced research and project stage at the eighth-semester level." },
];

const evaluation = [
  ["Attendance", "10"], ["Activity logbook", "15"], ["Project report and fieldwork", "25"],
  ["Research innovativeness", "25"], ["Presentation", "15"], ["Viva voce", "10"],
];

const learningObjectives = [
  "Integration of classroom with workplace",
  "Understanding the world of work",
  "Hybrid model learning (physical and online)",
  "Developing research aptitude",
  "Exposure to emerging technologies",
  "Enhancing entrepreneurial capabilities",
  "Decision-making and teamwork skills",
  "Social and citizenship responsibility",
  "Collaborative influence",
  "Enhancing professional competency",
];

export default async function InternshipPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Curriculum & Training Manual" title="JSD Internship Programme" subtitle="The structure, project tracks and assessment below are transcribed from the supplied JSD Internship Curriculum & Training Manual." breadcrumbs={[{ label: "Internship" }]} />
      <section className="mx-auto max-w-6xl space-y-14 px-4 py-16 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Three project tracks</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              ["Employment with Social Service", "Community-service and livelihood research."],
              ["Read and Teach", "Education and teaching project work."],
              ["Learn and Lead", "Leadership, public participation and learning."],
            ].map(([title, detail]) => <article key={title} className="rounded-2xl border border-slate-200 p-6"><h3 className="font-serif text-lg font-bold text-[#0b1f4d]">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p></article>)}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Stages and duration</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {stages.map((stage, index) => <article key={stage.name} className="rounded-2xl bg-slate-50 p-6"><p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Stage 0{index + 1}</p><h3 className="mt-2 font-serif text-lg font-bold text-[#0b1f4d]">{stage.name}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{stage.detail}</p></article>)}
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Training schedule</h2>
            <ol className="mt-5 space-y-4 text-sm text-slate-700">
              <li><strong>1. Orientation and basic training</strong></li>
              <li><strong>2. Office and practical training</strong></li>
              <li><strong>3. Fieldwork and project execution</strong></li>
              <li><strong>4. Documentation and assessment</strong>, including the activity logbook, project report, presentation and viva voce.</li>
            </ol>
            <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-slate-600">Skills covered</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">Communication, computer and digital skills, data collection, field surveys, research methodology, report writing, teamwork, project management and professional ethics.</p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Assessment (100 marks)</h2>
            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm"><thead className="bg-slate-50"><tr><th className="px-4 py-3">Component</th><th className="px-4 py-3 text-right">Marks</th></tr></thead><tbody>{evaluation.map(([name, marks]) => <tr key={name} className="border-t border-slate-100"><td className="px-4 py-3">{name}</td><td className="px-4 py-3 text-right font-semibold">{marks}</td></tr>)}</tbody></table>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Learning objectives listed in the manual</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {learningObjectives.map((objective) => <li key={objective} className="rounded-xl border border-slate-200 p-4 text-sm text-slate-700">{objective}</li>)}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">The manual cites the National Education Policy 2020 and the UGC Internship/Research Internship Guidelines 2024.</p>
        </div>

        <div className="rounded-2xl bg-[#0b1f4d] p-7 text-white">
          <h2 className="font-serif text-2xl font-bold">Ask about the current application process</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">The supplied manual does not include a current application link or dates. Contact the Council to confirm availability, eligibility and the applicable process.</p>
          <div className="mt-5 flex flex-wrap gap-3"><a className="rounded-lg bg-[#d4a024] px-4 py-2.5 text-sm font-bold text-[#06122e]" href={`mailto:${settings.email}`}>Email {settings.email}</a><a className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white" href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}>WhatsApp {settings.whatsapp}</a></div>
        </div>
      </section>
    </div>
  );
}
