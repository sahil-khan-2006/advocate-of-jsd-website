import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
  hindiTag?: string;
  breadcrumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
}

export default function PageHeader({
  badge,
  title,
  subtitle,
  hindiTag,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0b1f4d] text-white border-b-4 border-[#d4a024]">
      <div className="absolute inset-0 bg-civic-pattern opacity-80 pointer-events-none" />
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#d4a024]/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -bottom-24 w-96 h-96 rounded-full bg-[#0d6e26]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300">
            <li>
              <Link href="/" className="hover:text-[#f5d98e] transition">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#d4a024]" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#f5d98e] transition">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#f5d98e] font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#d4a024]/20 text-[#f5d98e] border border-[#d4a024]/40">
            {badge}
          </span>
          {hindiTag && (
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-[#0d6e26]/35 text-emerald-100 border border-emerald-400/30">
              {hindiTag}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white max-w-4xl leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
          {subtitle}
        </p>

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
