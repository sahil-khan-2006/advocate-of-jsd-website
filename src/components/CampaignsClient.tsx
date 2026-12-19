import React from "react";
import Link from "next/link";
import type { Campaign } from "@/db/schema";

export default function CampaignsClient({ campaigns }: { campaigns: Campaign[] }) {
  if (campaigns.length === 0) {
    return <p className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-slate-700">No project tracks are listed in the current curriculum.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {campaigns.map((campaign) => (
        <article key={campaign.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Curriculum project</p>
            <h2 className="mt-2 font-serif text-xl font-bold text-[#0b1f4d]">{campaign.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{campaign.description}</p>
            <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-600">Curriculum areas</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-600">
              {campaign.activities.map((activity) => <li key={activity}>{activity}</li>)}
            </ul>
            <p className="mt-5 text-sm text-slate-600">{campaign.participationInfo}</p>
            <Link href="/contact" className="mt-5 inline-flex rounded-lg bg-[#0b1f4d] px-4 py-2.5 text-sm font-semibold text-white">Ask about this track</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
