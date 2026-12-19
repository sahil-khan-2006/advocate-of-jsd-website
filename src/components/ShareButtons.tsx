"use client";

import React, { useState } from "react";
import { Share2, Check, Link as LinkIcon } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  path?: string;
  compact?: boolean;
}

export default function ShareButtons({ title, path = "", compact = false }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getFullUrl = () => {
    if (typeof window !== "undefined") {
      return path ? `${window.location.origin}${path}` : window.location.href;
    }
    return `https://www.advofjsd.com${path}`;
  };

  const handleShare = (platform: "whatsapp" | "facebook" | "twitter" | "linkedin" | "telegram") => {
    const url = encodeURIComponent(getFullUrl());
    const text = encodeURIComponent(
      `${title} — Advocate of JSD Council (N.P.O.) | जन SAVE THE DEMOCRACY`
    );

    const shareUrls: Record<typeof platform, string> = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      telegram: `https://t.me/share/url?url=${url}&text=${text}`,
    };

    window.open(shareUrls[platform], "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getFullUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <Share2 className="w-3.5 h-3.5 text-[#b8861b]" />
        {!compact && "Share:"}
      </span>
      <button
        type="button"
        onClick={() => handleShare("whatsapp")}
        className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition"
        title="Share on WhatsApp"
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={() => handleShare("facebook")}
        className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition"
        title="Share on Facebook"
      >
        Facebook
      </button>
      <button
        type="button"
        onClick={() => handleShare("twitter")}
        className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition"
        title="Share on X (Twitter)"
      >
        X
      </button>
      {!compact && (
        <button
          type="button"
          onClick={() => handleShare("telegram")}
          className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-[#26A5E4] hover:text-white hover:border-[#26A5E4] transition"
          title="Share on Telegram"
        >
          Telegram
        </button>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-[#0b1f4d] hover:text-[#0b1f4d] transition"
        title="Copy Link"
      >
        {copied ? (
          <>
            <Check className="w-3 h-3 text-emerald-600" />
            Copied
          </>
        ) : (
          <>
            <LinkIcon className="w-3 h-3" />
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}
