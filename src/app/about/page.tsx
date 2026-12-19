import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "About the Council",
  description: "JSD Council's social development approach, programmes and financial model.",
};

const sections = [
  {
    title: "The problem",
    paragraphs: [
      "The objective of Advocate of JSD Council (N.P.O.) is Social Development with Justice. Rural and disadvantaged communities in Bihar need better access to information about government schemes, education, healthcare services, legal rights and environmental protection.",
      "The Council identifies challenges including communication between citizens and government authorities, grievance guidance, monitoring public welfare schemes, digital literacy, technical skills and equal access to employment opportunities.",
    ],
  },
  {
    title: "The solution",
    paragraphs: [
      "Under Jan Save the Democracy (JSD), the organization promotes inclusive development through the One Plant, One Commitment plantation membership campaign and three key pillars: Read and Teach, Learn and Lead, and Employment with Social Service.",
      "Activities include digital and technical training for students and young people, training village-level Jan Samvad Representatives, and issuing Vendor IDs to eligible representatives to work within the organization's framework. Representatives may access employment opportunities through assignments authorized under the organization's rules and regulations.",
      "The organization aims to explore legal insurance or legal assistance protection for representatives who may face alleged false or malicious cases arising from authorized duties. Any such protection is subject to applicable laws, eligibility criteria and available financial resources.",
      "Other activities include eligible material supply, initiatives related to local processing units, and the quarterly publication and distribution of Jan Shodh Katha.",
    ],
  },
  {
    title: "Innovation",
    paragraphs: [
      "JSD is developing an integrated model connecting social service, digital public participation and local entrepreneurship. Jan Samvad Representatives will document public grievances using factual information, create news reports and videos about education, healthcare and legal awareness, and coordinate with relevant government departments.",
      "Representatives will work within JSD's institutional framework through Vendor IDs issued by the organization and perform assignments authorized under established rules. The approach aims to promote public participation, skill development, transparency, accountability and local employment opportunities.",
      "Activities will be monitored and documented through digital platforms. Educational resources, local processing initiatives and Jan Shodh Katha are intended to further public welfare and employment generation.",
    ],
  },
  {
    title: "Revenue and financial model",
    paragraphs: [
      "The financial model is based on eligible membership fees, government grants, Corporate Social Responsibility support, philanthropic contributions, training programmes, educational materials, digital services, authorized service contracts and sales of locally processed products.",
      "Government material supply activities will be undertaken only subject to eligibility requirements, tender procedures, necessary approvals and duly authorized contracts. Representatives may receive remuneration or generate income through assignments allocated and authorized by JSD, subject to applicable terms and conditions.",
      "The proposed annual expenditure is ₹11 lakh per subdivision. With adequate financial support, the organization aims to expand its programmes across all subdivisions of Bihar. Organizational income and resources will be used in accordance with applicable laws, regulations and governing rules.",
    ],
  },
];

const indicators = [
  "Number of trained students and young people",
  "Number of Vendor IDs issued",
  "Number of authorized assignments completed",
  "Number of public grievances documented",
  "Progress in resolving public grievances",
  "Measurable local employment opportunities generated",
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return (
    <div className="bg-white">
      <PageHeader badge="Organization Profile" title={settings.orgName} subtitle="Social Development with Justice" breadcrumbs={[{ label: "About Us" }]} />
      <section className="mx-auto max-w-5xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <article key={section.title}>
            <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 leading-relaxed text-slate-700">{paragraph}</p>)}
          </article>
        ))}
        <article>
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">How progress will be measured</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">{indicators.map((indicator) => <li key={indicator}>{indicator}</li>)}</ul>
        </article>
        <article className="rounded-2xl bg-slate-50 p-6">
          <h2 className="font-serif text-2xl font-bold text-[#0b1f4d]">Registered office</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{settings.saharsaAddress}</p>
          <p className="mt-2 text-sm text-slate-600">Additional office listed by the Council: Patna, Bihar 800006.</p>
        </article>
      </section>
    </div>
  );
}
