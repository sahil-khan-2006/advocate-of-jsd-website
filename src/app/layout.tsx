import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Merriweather, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSiteSettings } from "@/lib/data";

const serif = Merriweather({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "जन Save the Democracy | Advocate of JSD Council (N.P.O.)", template: "%s | जन Save the Democracy" },
  description: "Advocate of JSD Council’s profile, internship curriculum, three project tracks, registration details, and contact channels in Bihar.",
  keywords: [
    "Advocate of JSD Council",
    "JSD Council NPO",
    "Save the Democracy",
    "Read and Teach Campaign",
    "Learn and Lead Project",
    "Rojgar ke sath Samaj Seva",
    "Section 8 NGO Bihar",
    "Patna Saharsa NGO",
    "Legal Awareness India",
  ],
  icons: {
    icon: "/images/jsd-logo.jpeg",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${devanagari.variable}`}
    >
      <body
        style={{
          fontFamily:
            "var(--font-sans), var(--font-devanagari), system-ui, -apple-system, sans-serif",
        }}
        className="min-h-screen flex flex-col bg-white text-slate-900 antialiased"
      >
        <Navbar settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
