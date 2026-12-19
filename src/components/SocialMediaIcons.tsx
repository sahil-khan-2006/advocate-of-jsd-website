import React from "react";
import type { SiteSettings } from "@/db/schema";

export interface SocialPlatformItem {
  key: string;
  name: string;
  url: string;
  isPlaceholder: boolean;
  bgHover: string;
  icon: React.ReactNode;
}

export function getSocialPlatforms(settings: SiteSettings): SocialPlatformItem[] {
  const checkPlaceholder = (u: string) =>
    !u || u.includes("placeholder") || u.startsWith("[") || u === "#";

  const platforms = [
    {
      key: "facebook",
      name: "Facebook",
      url: settings.socialFacebook || "https://facebook.com",
      isPlaceholder: checkPlaceholder(settings.socialFacebook),
      bgHover: "hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
        </svg>
      ),
    },
    {
      key: "instagram",
      name: "Instagram",
      url: settings.socialInstagram || "https://instagram.com",
      isPlaceholder: checkPlaceholder(settings.socialInstagram),
      bgHover: "hover:bg-[#E4405F] hover:border-[#E4405F] hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      ),
    },
    {
      key: "youtube",
      name: "YouTube",
      url: settings.socialYoutube || "https://youtube.com",
      isPlaceholder: checkPlaceholder(settings.socialYoutube),
      bgHover: "hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C1.96 8.9 1.96 12 1.96 12s0 3.1.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.71.46-4.81.46-4.81s0-3.1-.46-4.81zM10 15.15V8.85L15.5 12 10 15.15z" />
        </svg>
      ),
    },
    {
      key: "linkedin",
      name: "LinkedIn",
      url: settings.socialLinkedin || "https://linkedin.com",
      isPlaceholder: checkPlaceholder(settings.socialLinkedin),
      bgHover: "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      key: "twitter",
      name: "X (Twitter)",
      url: settings.socialTwitter || "https://x.com",
      isPlaceholder: checkPlaceholder(settings.socialTwitter),
      bgHover: "hover:bg-slate-900 hover:border-slate-900 hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      key: "whatsapp",
      name: "WhatsApp",
      url: settings.socialWhatsapp || "https://wa.me/919534000333",
      isPlaceholder: false,
      bgHover: "hover:bg-[#25D366] hover:border-[#25D366] hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39.01.56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
      ),
    },
    {
      key: "telegram",
      name: "Telegram",
      url: settings.socialTelegram || "https://t.me",
      isPlaceholder: checkPlaceholder(settings.socialTelegram),
      bgHover: "hover:bg-[#26A5E4] hover:border-[#26A5E4] hover:text-white",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
  ];
  platforms.push({
    ...platforms[0],
    key: "facebook-reel",
    name: "Facebook Reel",
    url: "https://www.facebook.com/share/r/1ZwJ7mh3TY/",
    isPlaceholder: false,
  });
  platforms.push({
    key: "threads",
    name: "Threads",
    url: "https://www.threads.com/share/DczCrRmt2",
    isPlaceholder: false,
    bgHover: "hover:bg-slate-900 hover:border-slate-900 hover:text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 2C6.45 2 3 5.78 3 11.82 3 18.05 6.48 22 12.12 22c4.38 0 7.05-2.32 7.05-6.03 0-2.68-1.43-4.48-4.02-5.06-.48-2.08-1.55-3.12-3.2-3.12-1.38 0-2.39.77-2.8 2.11l1.91.61c.15-.5.42-.74.83-.74.53 0 .87.42 1.06 1.27-.35-.02-.7-.03-1.07-.03-3.02 0-4.74 1.5-4.74 3.91 0 2.23 1.57 3.67 4 3.67 2.28 0 3.76-1.31 3.96-3.43 1.18.48 1.81 1.42 1.81 2.81 0 2.53-1.79 4.03-4.79 4.03-4.45 0-7.1-3.06-7.1-8.2 0-4.93 2.57-7.78 6.98-7.78 3.69 0 6.12 2.03 6.78 5.6l1.98-.37C19.91 4.58 16.8 2 12 2zm-.86 14.67c-1.3 0-2.02-.64-2.02-1.8 0-1.26.93-1.95 2.76-1.95.43 0 .86.02 1.28.07.01 2.42-.62 3.68-2.02 3.68z" />
      </svg>
    ),
  });
  return platforms.filter((platform) => !platform.isPlaceholder);
}
