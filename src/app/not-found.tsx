import React from "react";
import Link from "next/link";
import { Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-20 bg-slate-50">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#fbf3dc] text-[#8a610c]">
          404 • Page Not Found
        </span>
        <h1 className="mt-4 text-2xl sm:text-3xl font-serif font-bold text-[#0b1f4d]">
          Requested Page Could Not Be Located
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          The page you are looking for may have moved or been updated. Explore our core programmes or return to the Advocate of JSD Council homepage.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0b1f4d] text-white text-sm font-bold hover:bg-[#133170] transition"
          >
            <Home className="w-4 h-4 text-[#d4a024]" />
            Homepage
          </Link>
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-[#0b1f4d] text-sm font-bold hover:border-[#0b1f4d] transition"
          >
            <Compass className="w-4 h-4" />
            Explore Programmes
          </Link>
        </div>
      </div>
    </div>
  );
}
