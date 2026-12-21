"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  ShieldCheck,
  LogOut,
  Settings,
  Layers,
  Megaphone,
  Calendar,
  FileText,
  HelpCircle,
  Inbox,
  Upload,
  Trash2,
  Plus,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Edit3,
} from "lucide-react";
import type {
  SiteSettings,
  Programme,
  Campaign,
  OrgEvent,
  GalleryItem,
  TransparencyDocument,
  FaqItem,
  Testimonial,
  ContactMessage,
  NewsletterSubscriber,
} from "@/db/schema";

interface CmsBundle {
  settings: SiteSettings;
  programmes: Programme[];
  campaigns: Campaign[];
  events: OrgEvent[];
  gallery: GalleryItem[];
  transparency: TransparencyDocument[];
  faqs: FaqItem[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  subscribers: NewsletterSubscriber[];
}

const TRANSPARENCY_CATEGORIES = [
  "Registration Certificates",
  "Section 8 Company Registration Details",
  "NGO Darpan Registration",
  "CIN and NPO Registration Information",
  "GST Registration Details",
  "Udyam Registration",
  "GeM Seller Registration",
  "CSR-related Information",
  "Annual Reports",
  "Financial Statements",
  "Audited Reports",
  "Activity Reports",
  "Project Reports",
  "Donation Utilization Reports",
  "Organizational Policies",
];

export default function AdminDashboardClient({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<CmsBundle | null>(null);
  const [loadError, setLoadError] = useState("");
  const [activeTab, setActiveTab] = useState<
    | "settings"
    | "programmes"
    | "campaigns"
    | "events_gallery"
    | "transparency"
    | "faqs"
    | "inbox"
  >("settings");
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const showToast = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchCmsData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/cms");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load website content.");
      setData(json);
      setLoadError("");
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load website content.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchCmsData();
    }
  }, [authenticated, fetchCmsData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || "Invalid credentials.");
      } else {
        setAuthenticated(true);
        setPassword("");
      }
    } catch {
      setAuthError("Unable to reach authentication server.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  };

  const runCmsAction = async (
    resource: string,
    action: string,
    payload?: unknown,
    id?: number
  ) => {
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resource, action, payload, id }),
      });
      if (!res.ok) {
        showToast("err", "Update failed. Please check inputs.");
        return false;
      }
      showToast("ok", "Changes saved & published across the website.");
      await fetchCmsData();
      return true;
    } catch {
      showToast("err", "Network error while saving.");
      return false;
    }
  };

  const uploadFileHelper = async (
    file: File
  ): Promise<{ url: string; fileName: string } | null> => {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        showToast("err", json.error || "Upload failed.");
        return null;
      }
      showToast("ok", `Uploaded ${json.fileName}`);
      return { url: json.url, fileName: json.fileName };
    } catch {
      showToast("err", "File upload failed.");
      return null;
    }
  };

  // ==================== LOGIN SCREEN ====================
  if (!authenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="bg-[#0b1f4d] text-white p-7 text-center border-b-4 border-[#d4a024]">
            <ShieldCheck className="w-10 h-10 text-[#d4a024] mx-auto mb-2" />
            <h1 className="text-xl font-serif font-bold">
              Administrator CMS Login
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Advocate of JSD Council (N.P.O.) â€” Content &amp; Document Management
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-7 space-y-4">
            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
                {authError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Administrator Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter administrator password"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0b1f4d] hover:bg-[#133170] text-white font-bold text-sm transition cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED DASHBOARD ====================
  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashboard Header */}
        <div className="rounded-2xl bg-[#0b1f4d] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md border-b-4 border-[#d4a024]">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5d98e]">
              Secure Administrator Portal
            </span>
            <h1 className="mt-1 text-2xl sm:text-3xl font-serif font-bold">
              Website &amp; Transparency CMS
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Manage announcements, programmes, campaigns, gallery uploads, PDF reports, FAQs, and enquiries.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div
            className={`mt-4 p-4 rounded-xl flex items-center gap-2.5 text-sm font-semibold shadow-sm ${
              toast.type === "ok"
                ? "bg-emerald-50 border border-emerald-300 text-emerald-900"
                : "bg-red-50 border border-red-300 text-red-900"
            }`}
          >
            {toast.type === "ok" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            )}
            <span>{toast.msg}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: "settings", label: "Settings & Socials", icon: Settings },
            { id: "programmes", label: "Programmes", icon: Layers },
            { id: "campaigns", label: "Campaigns", icon: Megaphone },
            { id: "events_gallery", label: "Events & Gallery", icon: Calendar },
            { id: "transparency", label: "Transparency & PDFs", icon: FileText },
            { id: "faqs", label: "FAQs & Voices", icon: HelpCircle },
            {
              id: "inbox",
              label: `Enquiries (${data?.messages.length ?? 0})`,
              icon: Inbox,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#0b1f4d] text-[#f5d98e] shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#0b1f4d]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="mt-8">
          {loading && !data ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-sm text-slate-500">
              Loading CMS data...
            </div>
          ) : loadError ? (
            <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
              <h2 className="mt-3 text-lg font-bold text-slate-900">Website content could not be loaded</h2>
              <p className="mt-2 text-sm text-slate-600">{loadError}</p>
              <button type="button" onClick={fetchCmsData} className="mt-5 rounded-xl bg-[#0b1f4d] px-5 py-3 text-sm font-bold text-white">Try again</button>
            </div>
          ) : data ? (
            <>
              {activeTab === "settings" && (
                <SettingsManager
                  settings={data.settings}
                  onSave={(payload) => runCmsAction("settings", "update", payload)}
                />
              )}
              {activeTab === "programmes" && (
                <ProgrammesManager
                  items={data.programmes}
                  onAction={(action, payload, id) =>
                    runCmsAction("programmes", action, payload, id)
                  }
                  onUpload={uploadFileHelper}
                />
              )}
              {activeTab === "campaigns" && (
                <CampaignsManager
                  items={data.campaigns}
                  onAction={(action, payload, id) =>
                    runCmsAction("campaigns", action, payload, id)
                  }
                  onUpload={uploadFileHelper}
                />
              )}
              {activeTab === "events_gallery" && (
                <EventsGalleryManager
                  events={data.events}
                  gallery={data.gallery}
                  onEventAction={(action, payload, id) =>
                    runCmsAction("events", action, payload, id)
                  }
                  onGalleryAction={(action, payload, id) =>
                    runCmsAction("gallery", action, payload, id)
                  }
                  onUpload={uploadFileHelper}
                />
              )}
              {activeTab === "transparency" && (
                <TransparencyManager
                  docs={data.transparency}
                  onAction={(action, payload, id) =>
                    runCmsAction("transparency", action, payload, id)
                  }
                  onUpload={uploadFileHelper}
                />
              )}
              {activeTab === "faqs" && (
                <FaqsTestimonialsManager
                  faqs={data.faqs}
                  testimonials={data.testimonials}
                  onFaqAction={(action, payload, id) =>
                    runCmsAction("faqs", action, payload, id)
                  }
                  onTestimonialAction={(action, payload, id) =>
                    runCmsAction("testimonials", action, payload, id)
                  }
                />
              )}
              {activeTab === "inbox" && (
                <InboxManager
                  messages={data.messages}
                  subscribers={data.subscribers}
                  onMessageAction={(action, id) =>
                    runCmsAction("messages", action, undefined, id)
                  }
                />
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ==================== SUB-MANAGER 1: SETTINGS, SOCIALS & REGISTRATIONS ==================== */
function SettingsManager({
  settings,
  onSave,
}: {
  settings: SiteSettings;
  onSave: (payload: Partial<SiteSettings>) => Promise<boolean>;
}) {
  const [form, setForm] = useState<SiteSettings>(settings);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const updateRegRecord = (
    idx: number,
    field: "value" | "status" | "description",
    val: string
  ) => {
    const next = [...form.registrationRecords];
    next[idx] = {
      ...next[idx],
      [field]: val,
    } as SiteSettings["registrationRecords"][number];
    setForm({ ...form, registrationRecords: next });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-8"
    >
      {/* Homepage Announcement & Organization Content */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          1. Homepage Announcement, Mission &amp; Contact Details
        </h2>

        <div className="flex items-center gap-3">
          <input
            id="ann-active"
            type="checkbox"
            checked={form.announcementActive}
            onChange={(e) =>
              setForm({ ...form, announcementActive: e.target.checked })
            }
            className="w-4 h-4"
          />
          <label htmlFor="ann-active" className="text-sm font-bold text-[#0b1f4d]">
            Show Top Homepage Announcement Bar
          </label>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
            Announcement Text
          </label>
          <input
            type="text"
            value={form.announcementText}
            onChange={(e) =>
              setForm({ ...form, announcementText: e.target.value })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              English Slogan (Hero Heading)
            </label>
            <input
              type="text"
              value={form.englishSlogan}
              onChange={(e) => setForm({ ...form, englishSlogan: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Hindi Main Slogan
            </label>
            <input
              type="text"
              value={form.hindiSlogan}
              onChange={(e) => setForm({ ...form, hindiSlogan: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
            Mission Statement
          </label>
          <textarea
            rows={2}
            value={form.missionStatement}
            onChange={(e) =>
              setForm({ ...form, missionStatement: e.target.value })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Official WhatsApp
            </label>
            <input
              type="text"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Registered Offices Summary
            </label>
            <input
              type="text"
              value={form.registeredOffices}
              onChange={(e) =>
                setForm({ ...form, registeredOffices: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Patna Office Address
            </label>
            <input
              type="text"
              value={form.patnaAddress}
              onChange={(e) => setForm({ ...form, patnaAddress: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Saharsa Office Address
            </label>
            <input
              type="text"
              value={form.saharsaAddress}
              onChange={(e) =>
                setForm({ ...form, saharsaAddress: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Social Media URLs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          2. Social Media Profile URLs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "Facebook URL", key: "socialFacebook" as const },
            { label: "Instagram URL", key: "socialInstagram" as const },
            { label: "YouTube URL", key: "socialYoutube" as const },
            { label: "LinkedIn URL", key: "socialLinkedin" as const },
            { label: "X (Twitter) URL", key: "socialTwitter" as const },
            { label: "WhatsApp Direct URL", key: "socialWhatsapp" as const },
            { label: "Telegram URL", key: "socialTelegram" as const },
          ].map((item) => (
            <div key={item.key}>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                {item.label}
              </label>
              <input
                type="text"
                value={form[item.key]}
                onChange={(e) => setForm({ ...form, [item.key]: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Editable Registration Identification Records */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          3. Statutory Identification &amp; Registration Placeholders
        </h2>
        <p className="text-xs text-slate-600">
          Update CIN, NGO Darpan ID, GST, Udyam, GeM, or CSR numbers once verified, and switch status from Placeholder to Verified.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {form.registrationRecords.map((rec, idx) => (
            <div
              key={rec.key}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0b1f4d]">
                  {rec.label}
                </span>
                <select
                  value={rec.status}
                  onChange={(e) =>
                    updateRegRecord(idx, "status", e.target.value)
                  }
                  className="text-xs px-2 py-1 rounded border border-slate-300 bg-white"
                >
                  <option value="verified">Verified</option>
                  <option value="placeholder">Placeholder</option>
                </select>
              </div>
              <input
                type="text"
                value={rec.value}
                onChange={(e) => updateRegRecord(idx, "value", e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0b1f4d] hover:bg-[#133170] text-white font-bold text-sm transition cursor-pointer shadow-md"
      >
        <Save className="w-4 h-4 text-[#d4a024]" />
        Save Organization &amp; Social Settings
      </button>
    </form>
  );
}

/* ==================== SUB-MANAGER 2: PROGRAMMES ==================== */
function ProgrammesManager({
  items,
  onAction,
  onUpload,
}: {
  items: Programme[];
  onAction: (action: string, payload?: unknown, id?: number) => Promise<boolean>;
  onUpload: (file: File) => Promise<{ url: string; fileName: string } | null>;
}) {
  const emptyForm = {
    title: "",
    councilName: "à¤œà¤¨ à¤ªà¤°à¤¿à¤·à¤¦",
    statusBadge: "Council Initiative",
    shortDescription: "",
    fullDescription: "",
    imageUrl: "",
    objectives: "",
    beneficiaries: "",
    activities: "",
    expectedImpact: "",
    sortOrder: items.length + 1,
    isPublished: true,
  };
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const startEdit = (p: Programme) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      councilName: p.councilName,
      statusBadge: p.statusBadge,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      imageUrl: p.imageUrl,
      objectives: p.objectives.join("\n"),
      beneficiaries: p.beneficiaries.join("\n"),
      activities: p.activities.join("\n"),
      expectedImpact: p.expectedImpact,
      sortOrder: p.sortOrder,
      isPublished: p.isPublished,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = editingId
      ? await onAction("update", form, editingId)
      : await onAction("create", form);
    if (ok) {
      setEditingId(null);
      setForm(emptyForm);
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
            {editingId ? "Edit Programme" : "Add New Programme"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-xs font-bold text-slate-500 underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Programme Title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            placeholder="Council Name (e.g. à¤¶à¤¿à¤•à¥à¤·à¤¾ à¤ªà¤°à¤¿à¤·à¤¦)"
            value={form.councilName}
            onChange={(e) => setForm({ ...form, councilName: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            placeholder="Status Badge (Core / Proposed Model)"
            value={form.statusBadge}
            onChange={(e) => setForm({ ...form, statusBadge: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <input
          type="text"
          required
          placeholder="Short Summary *"
          value={form.shortDescription}
          onChange={(e) =>
            setForm({ ...form, shortDescription: e.target.value })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />

        <textarea
          rows={3}
          required
          placeholder="Detailed Programme Description *"
          value={form.fullDescription}
          onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <input
            type="text"
            placeholder="Photograph URL (or upload image)"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="flex-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0b1f4d] cursor-pointer shrink-0">
            <Upload className="w-3.5 h-3.5" />
            Upload Photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const res = await onUpload(f);
                  if (res) setForm((prev) => ({ ...prev, imageUrl: res.url }));
                }
              }}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <textarea
            rows={3}
            placeholder="Objectives (one per line)"
            value={form.objectives}
            onChange={(e) => setForm({ ...form, objectives: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <textarea
            rows={3}
            placeholder="Target Beneficiaries (one per line)"
            value={form.beneficiaries}
            onChange={(e) => setForm({ ...form, beneficiaries: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <textarea
            rows={3}
            placeholder="Activities (one per line)"
            value={form.activities}
            onChange={(e) => setForm({ ...form, activities: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
          />
        </div>

        <input
          type="text"
          placeholder="Expected Social Impact"
          value={form.expectedImpact}
          onChange={(e) => setForm({ ...form, expectedImpact: e.target.value })}
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0b1f4d] text-white text-sm font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {editingId ? "Update Programme" : "Publish Programme"}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl p-5 border border-slate-200 flex items-start justify-between gap-4"
          >
            <div>
              <span className="text-[11px] font-bold text-[#0d6e26]">
                {p.councilName} â€¢ {p.statusBadge}
              </span>
              <h3 className="text-base font-serif font-bold text-[#0b1f4d] mt-0.5">
                {p.title}
              </h3>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                {p.shortDescription}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(p)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0b1f4d] cursor-pointer"
                title="Edit"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onAction("delete", undefined, p.id)}
                className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== SUB-MANAGER 3: CAMPAIGNS ==================== */
function CampaignsManager({
  items,
  onAction,
  onUpload,
}: {
  items: Campaign[];
  onAction: (action: string, payload?: unknown, id?: number) => Promise<boolean>;
  onUpload: (file: File) => Promise<{ url: string; fileName: string } | null>;
}) {
  const empty = {
    title: "",
    subtitle: "",
    category: "Education & Awareness",
    status: "active",
    imageUrl: "",
    description: "",
    objectives: "",
    activities: "",
    participationInfo: "",
    location: "Patna & Saharsa, Bihar",
    sortOrder: items.length + 1,
  };
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(empty);

  return (
    <div className="space-y-8">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const ok = editingId
            ? await onAction("update", form, editingId)
            : await onAction("create", form);
          if (ok) {
            setEditingId(null);
            setForm(empty);
          }
        }}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4"
      >
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          {editingId ? "Update Campaign" : "Publish New Campaign"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Campaign Title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            placeholder="Hindi / Council Subtitle"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="active">Active Campaign</option>
            <option value="upcoming">Upcoming Campaign</option>
            <option value="completed">Completed Campaign</option>
          </select>
        </div>

        <textarea
          rows={3}
          required
          placeholder="Campaign Description *"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-[#0b1f4d] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Upload Banner
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const res = await onUpload(f);
                  if (res) setForm((prev) => ({ ...prev, imageUrl: res.url }));
                }
              }}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea
            rows={3}
            placeholder="Objectives (one per line)"
            value={form.objectives}
            onChange={(e) => setForm({ ...form, objectives: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <textarea
            rows={3}
            placeholder="Activities (one per line)"
            value={form.activities}
            onChange={(e) => setForm({ ...form, activities: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Participation Instructions"
            value={form.participationInfo}
            onChange={(e) =>
              setForm({ ...form, participationInfo: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0b1f4d] text-white text-sm font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {editingId ? "Save Campaign" : "Publish Campaign"}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-xl p-5 border border-slate-200 flex items-start justify-between gap-4"
          >
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-900">
                {c.status}
              </span>
              <h3 className="text-base font-serif font-bold text-[#0b1f4d] mt-1">
                {c.title}
              </h3>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                {c.description}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(c.id);
                  setForm({
                    title: c.title,
                    subtitle: c.subtitle,
                    category: c.category,
                    status: c.status,
                    imageUrl: c.imageUrl,
                    description: c.description,
                    objectives: c.objectives.join("\n"),
                    activities: c.activities.join("\n"),
                    participationInfo: c.participationInfo,
                    location: c.location,
                    sortOrder: c.sortOrder,
                  });
                }}
                className="p-2 rounded-lg bg-slate-100 text-[#0b1f4d] cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onAction("delete", undefined, c.id)}
                className="p-2 rounded-lg bg-red-50 text-red-700 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== SUB-MANAGER 4: EVENTS & GALLERY ==================== */
function EventsGalleryManager({
  events,
  gallery,
  onEventAction,
  onGalleryAction,
  onUpload,
}: {
  events: OrgEvent[];
  gallery: GalleryItem[];
  onEventAction: (action: string, payload?: unknown, id?: number) => Promise<boolean>;
  onGalleryAction: (action: string, payload?: unknown, id?: number) => Promise<boolean>;
  onUpload: (file: File) => Promise<{ url: string; fileName: string } | null>;
}) {
  const [evForm, setEvForm] = useState({
    title: "",
    category: "Workshop & Seminar",
    eventType: "upcoming",
    eventDate: "",
    location: "Patna, Bihar",
    description: "",
    imageUrl: "",
    isFeatured: true,
  });

  const [galForm, setGalForm] = useState({
    title: "",
    eventName: "",
    category: "Educational Activities",
    mediaType: "image",
    mediaUrl: "",
    eventDate: "2026",
    description: "",
  });

  return (
    <div className="space-y-10">
      {/* Add Event */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const ok = await onEventAction("create", evForm);
          if (ok) {
            setEvForm({
              title: "",
              category: "Workshop & Seminar",
              eventType: "upcoming",
              eventDate: "",
              location: "Patna, Bihar",
              description: "",
              imageUrl: "",
              isFeatured: true,
            });
          }
        }}
        className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
      >
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          Add Upcoming or Past Event
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Event Title *"
            value={evForm.title}
            onChange={(e) => setEvForm({ ...evForm, title: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <select
            value={evForm.eventType}
            onChange={(e) =>
              setEvForm({ ...evForm, eventType: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="upcoming">Upcoming Event</option>
            <option value="past">Past Event</option>
          </select>
          <input
            type="text"
            required
            placeholder="Date / Schedule Label *"
            value={evForm.eventDate}
            onChange={(e) =>
              setEvForm({ ...evForm, eventDate: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Location"
            value={evForm.location}
            onChange={(e) => setEvForm({ ...evForm, location: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            placeholder="Category (Educational Activity, Workshop & Seminar...)"
            value={evForm.category}
            onChange={(e) => setEvForm({ ...evForm, category: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>
        <textarea
          rows={2}
          required
          placeholder="Event Description *"
          value={evForm.description}
          onChange={(e) =>
            setEvForm({ ...evForm, description: e.target.value })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0b1f4d] text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Publish Event
        </button>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
            >
              <div>
                <p className="text-xs font-bold text-[#0b1f4d]">{ev.title}</p>
                <p className="text-[11px] text-slate-500">
                  {ev.eventType.toUpperCase()} â€¢ {ev.eventDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEventAction("delete", undefined, ev.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </form>

      {/* Upload Gallery Photo or Video */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!galForm.mediaUrl) return;
          const ok = await onGalleryAction("create", galForm);
          if (ok) {
            setGalForm({
              title: "",
              eventName: "",
              category: "Educational Activities",
              mediaType: "image",
              mediaUrl: "",
              eventDate: "2026",
              description: "",
            });
          }
        }}
        className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
      >
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          Upload Gallery Photograph or Video
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Media Title *"
            value={galForm.title}
            onChange={(e) => setGalForm({ ...galForm, title: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <select
            value={galForm.mediaType}
            onChange={(e) =>
              setGalForm({ ...galForm, mediaType: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="image">Photograph (Image)</option>
            <option value="video">Video (YouTube or MP4 URL)</option>
          </select>
          <select
            value={galForm.category}
            onChange={(e) =>
              setGalForm({ ...galForm, category: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="Educational Activities">Educational Activities</option>
            <option value="Workshops & Seminars">Workshops &amp; Seminars</option>
            <option value="Social Awareness Programmes">
              Social Awareness Programmes
            </option>
            <option value="Community Engagement">Community Engagement</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Event Name"
            value={galForm.eventName}
            onChange={(e) =>
              setGalForm({ ...galForm, eventName: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            placeholder="Event Date / Year"
            value={galForm.eventDate}
            onChange={(e) =>
              setGalForm({ ...galForm, eventDate: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-[#0b1f4d] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Choose {galForm.mediaType === "image" ? "Photo" : "Video"}
            <input
              type="file"
              accept={galForm.mediaType === "image" ? "image/*" : "video/*"}
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const res = await onUpload(f);
                  if (res)
                    setGalForm((prev) => ({ ...prev, mediaUrl: res.url }));
                }
              }}
            />
          </label>
          {galForm.mediaType === "video" && <input type="url" required placeholder="Paste a YouTube or video link" value={galForm.mediaUrl} onChange={(e) => setGalForm({ ...galForm, mediaUrl: e.target.value })} className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />}
          {galForm.mediaType === "image" && galForm.mediaUrl && <span className="self-center text-sm text-emerald-800">Photo selected and ready to publish</span>}
        </div>

        <input
          type="text"
          placeholder="Short Caption / Description"
          value={galForm.description}
          onChange={(e) =>
            setGalForm({ ...galForm, description: e.target.value })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0d6e26] text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add to Gallery
        </button>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {gallery.map((g) => (
            <div
              key={g.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
            >
              <div className="truncate">
                <p className="text-xs font-bold text-[#0b1f4d] truncate">
                  {g.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  {g.mediaType.toUpperCase()} â€¢ {g.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onGalleryAction("delete", undefined, g.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}

/* ==================== SUB-MANAGER 5: TRANSPARENCY & PDF REPORTS ==================== */
function TransparencyManager({
  docs,
  onAction,
  onUpload,
}: {
  docs: TransparencyDocument[];
  onAction: (action: string, payload?: unknown, id?: number) => Promise<boolean>;
  onUpload: (file: File) => Promise<{ url: string; fileName: string } | null>;
}) {
  const [newDoc, setNewDoc] = useState({
    title: "",
    category: "Annual Reports",
    financialYear: "2025-26",
    description: "",
    referenceNote: "Verified PDF uploaded by Administrator.",
    fileUrl: "",
    fileName: "",
  });

  return (
    <div className="space-y-8">
      {/* Add New Report */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const ok = await onAction("create", newDoc);
          if (ok) {
            setNewDoc({
              title: "",
              category: "Annual Reports",
              financialYear: "2025-26",
              description: "",
              referenceNote: "Verified PDF uploaded by Administrator.",
              fileUrl: "",
              fileName: "",
            });
          }
        }}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4"
      >
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          Upload New Transparency Report / Statutory PDF
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Document Title *"
            value={newDoc.title}
            onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <select
            value={newDoc.category}
            onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value })}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            {TRANSPARENCY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Financial Year / Period"
            value={newDoc.financialYear}
            onChange={(e) =>
              setNewDoc({ ...newDoc, financialYear: e.target.value })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <input
          type="text"
          placeholder="Document Description"
          value={newDoc.description}
          onChange={(e) =>
            setNewDoc({ ...newDoc, description: e.target.value })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
        />

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="PDF URL (or upload PDF file directly)"
            value={newDoc.fileUrl}
            onChange={(e) => setNewDoc({ ...newDoc, fileUrl: e.target.value })}
            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono"
          />
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d6e26] text-white text-xs font-bold cursor-pointer shrink-0">
            <Upload className="w-3.5 h-3.5" />
            Upload Official PDF
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const res = await onUpload(f);
                  if (res) {
                    setNewDoc((prev) => ({
                      ...prev,
                      fileUrl: res.url,
                      fileName: res.fileName,
                    }));
                  }
                }
              }}
            />
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0b1f4d] text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Save Document Entry
        </button>
      </form>

      {/* Existing 15+ Transparency Slots â€” Quick Upload / Replace PDF */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-lg font-serif font-bold text-[#0b1f4d]">
          Manage Existing Statutory &amp; Report Entries (Upload or Replace PDF)
        </h3>
        <div className="space-y-3">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0d6e26]">
                  {doc.category} ({doc.financialYear})
                </span>
                <h4 className="text-sm font-bold text-[#0b1f4d]">{doc.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Status:{" "}
                  {doc.fileUrl ? (
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-bold underline inline-flex items-center gap-1"
                    >
                      PDF Attached ({doc.fileName || "View"})
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-amber-800 font-semibold">
                      Not Yet Uploaded (Showing &ldquo;Coming Soon&rdquo;)
                    </span>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0b1f4d] hover:bg-[#133170] text-white text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#d4a024]" />
                  {doc.fileUrl ? "Replace PDF" : "Upload PDF"}
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        const uploaded = await onUpload(f);
                        if (uploaded) {
                          await onAction(
                            "update",
                            {
                              ...doc,
                              fileUrl: uploaded.url,
                              fileName: uploaded.fileName,
                              referenceNote: `Official verified PDF (${uploaded.fileName}) available for public download.`,
                            },
                            doc.id
                          );
                        }
                      }
                    }}
                  />
                </label>

                {doc.fileUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onAction(
                        "update",
                        {
                          ...doc,
                          fileUrl: null,
                          fileName: null,
                          referenceNote:
                            "Document Not Yet Uploaded â€” Coming Soon upon administrative verification.",
                        },
                        doc.id
                      )
                    }
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                  >
                    Clear PDF
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onAction("delete", undefined, doc.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                  title="Delete entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== SUB-MANAGER 6: FAQs & VERIFIED TESTIMONIALS ==================== */
function FaqsTestimonialsManager({
  faqs,
  testimonials,
  onFaqAction,
  onTestimonialAction,
}: {
  faqs: FaqItem[];
  testimonials: Testimonial[];
  onFaqAction: (action: string, payload?: unknown, id?: number) => Promise<boolean>;
  onTestimonialAction: (
    action: string,
    payload?: unknown,
    id?: number
  ) => Promise<boolean>;
}) {
  const [faqForm, setFaqForm] = useState({
    category: "About the NGO",
    question: "",
    answer: "",
  });

  const [testForm, setTestForm] = useState({
    name: "",
    role: "Read & Teach Volunteer",
    location: "Patna, Bihar",
    quote: "",
  });

  return (
    <div className="space-y-10">
      {/* FAQs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          Add Frequently Asked Question
        </h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const ok = await onFaqAction("create", faqForm);
            if (ok)
              setFaqForm({
                category: "About the NGO",
                question: "",
                answer: "",
              });
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              value={faqForm.category}
              onChange={(e) =>
                setFaqForm({ ...faqForm, category: e.target.value })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="About the NGO">About the NGO</option>
              <option value="Programmes and Campaigns">
                Programmes and Campaigns
              </option>
              <option value="Internships and Volunteering">
                Internships and Volunteering
              </option>
              <option value="Donations">Donations</option>
              <option value="General">General</option>
            </select>
            <input
              type="text"
              required
              placeholder="Question *"
              value={faqForm.question}
              onChange={(e) =>
                setFaqForm({ ...faqForm, question: e.target.value })
              }
              className="md:col-span-2 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <textarea
            rows={2}
            required
            placeholder="Answer *"
            value={faqForm.answer}
            onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0b1f4d] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add FAQ
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 space-y-2 max-h-80 overflow-y-auto">
          {faqs.map((f) => (
            <div
              key={f.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
            >
              <div>
                <span className="text-[10px] font-bold uppercase text-[#0d6e26]">
                  {f.category}
                </span>
                <p className="text-xs font-bold text-[#0b1f4d]">{f.question}</p>
              </div>
              <button
                type="button"
                onClick={() => onFaqAction("delete", undefined, f.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Testimonials */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          Publish Verified Volunteer / Community Testimonial
        </h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const ok = await onTestimonialAction("create", testForm);
            if (ok)
              setTestForm({
                name: "",
                role: "Read & Teach Volunteer",
                location: "Patna, Bihar",
                quote: "",
              });
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              placeholder="Participant Name *"
              value={testForm.name}
              onChange={(e) =>
                setTestForm({ ...testForm, name: e.target.value })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder="Role (e.g. Law Intern, Volunteer)"
              value={testForm.role}
              onChange={(e) =>
                setTestForm({ ...testForm, role: e.target.value })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder="Location"
              value={testForm.location}
              onChange={(e) =>
                setTestForm({ ...testForm, location: e.target.value })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <textarea
            rows={2}
            required
            placeholder="Genuine verified quote *"
            value={testForm.quote}
            onChange={(e) =>
              setTestForm({ ...testForm, quote: e.target.value })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0d6e26] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Publish Verified Testimonial
          </button>
        </form>

        {testimonials.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-2">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-[#0b1f4d]">
                    {t.name} ({t.role} â€¢ {t.location})
                  </p>
                  <p className="text-xs text-slate-600 italic mt-0.5">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTestimonialAction("delete", undefined, t.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== SUB-MANAGER 7: ENQUIRIES & NEWSLETTER INBOX ==================== */
function InboxManager({
  messages,
  subscribers,
  onMessageAction,
}: {
  messages: ContactMessage[];
  subscribers: NewsletterSubscriber[];
  onMessageAction: (action: string, id: number) => Promise<boolean>;
}) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-serif font-bold text-[#0b1f4d]">
          Website Contact Enquiries ({messages.length})
        </h2>
        {messages.length === 0 ? (
          <p className="text-sm text-slate-500">
            No enquiries submitted yet via the Contact Us page.
          </p>
        ) : (
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-4 rounded-xl border ${
                  m.status === "unread"
                    ? "bg-amber-50/50 border-amber-200"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#0d6e26]">
                      [{m.category}]
                    </span>{" "}
                    <strong className="text-sm text-[#0b1f4d]">
                      {m.subject}
                    </strong>
                  </div>
                  <div className="flex items-center gap-2">
                    {m.status === "unread" && (
                      <button
                        type="button"
                        onClick={() => onMessageAction("markRead", m.id)}
                        className="text-xs px-2.5 py-1 rounded bg-[#0b1f4d] text-white font-semibold cursor-pointer"
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onMessageAction("delete", m.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  From: <strong>{m.fullName}</strong> â€¢ {m.email}{" "}
                  {m.phone ? `â€¢ ${m.phone}` : ""}
                </p>
                <p className="mt-2 text-sm text-slate-700 whitespace-pre-line">
                  {m.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-serif font-bold text-[#0b1f4d] mb-3">
          Newsletter Subscribers ({subscribers.length})
        </h2>
        {subscribers.length === 0 ? (
          <p className="text-sm text-slate-500">No subscribers yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {subscribers.map((s) => (
              <span
                key={s.id}
                className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700"
              >
                {s.email}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
