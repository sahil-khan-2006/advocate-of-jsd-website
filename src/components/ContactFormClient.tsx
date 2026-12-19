"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactFormClient() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "General Enquiry",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<{
    state: "idle" | "submitting" | "success" | "error";
    message: string;
    refId?: number;
  }>({ state: "idle", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ state: "submitting", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          state: "error",
          message: data.error || "Unable to submit message.",
        });
      } else {
        setStatus({
          state: "success",
          message: data.message,
          refId: data.referenceId,
        });
        setForm({
          fullName: "",
          email: "",
          phone: "",
          category: "General Enquiry",
          subject: "",
          message: "",
        });
      }
    } catch {
      setStatus({
        state: "error",
        message: "Network error. Please try again or reach us via email/WhatsApp.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-5"
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#b8861b]">
          Send an Official Enquiry
        </span>
        <h2 className="mt-1 text-2xl font-serif font-bold text-[#0b1f4d]">
          Write to Advocate of JSD Council
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Use this form to send an enquiry to the Council.
        </p>
      </div>

      {status.state === "success" && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Enquiry Submitted Successfully</p>
            <p className="mt-0.5 text-xs sm:text-sm">{status.message}</p>
            {status.refId && (
              <p className="mt-1 text-xs font-mono text-emerald-800">
                Reference ID: #JSD-{status.refId}
              </p>
            )}
          </div>
        </div>
      )}

      {status.state === "error" && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-900">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Phone / WhatsApp Number
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Enquiry Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0b1f4d]"
          >
            <option value="General Enquiry">General Enquiry</option>
            <option value="Programmes & Campaigns">Programmes &amp; Campaigns</option>
            <option value="Internship & Volunteering">Internship &amp; Volunteering</option>
            <option value="Donation Information">Donation Information</option>
            <option value="Institutional Collaboration">Institutional Collaboration</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Subject *
        </label>
        <input
          type="text"
          required
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder="Brief subject of your message"
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Your Message *
        </label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Write your enquiry, collaboration proposal, or community message..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
        />
      </div>

      <button
        type="submit"
        disabled={status.state === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0b1f4d] hover:bg-[#133170] text-white font-bold text-sm transition cursor-pointer disabled:opacity-60"
      >
        <Send className="w-4 h-4 text-[#d4a024]" />
        {status.state === "submitting" ? "Submitting Enquiry..." : "Submit Official Enquiry"}
      </button>
    </form>
  );
}
