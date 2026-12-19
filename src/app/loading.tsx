import React from "react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 bg-white">
      <div className="w-14 h-20 mb-4 animate-pulse">
        <img
          src="/images/jsd-logo.jpeg"
          alt="Loading Advocate of JSD Council"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="w-8 h-8 rounded-full border-3 border-slate-200 border-t-[#d4a024] animate-spin" />
      <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#0b1f4d]">
        Loading Portal…
      </p>
    </div>
  );
}
