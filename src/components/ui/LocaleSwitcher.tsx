"use client";

import React from "react";
import { useI18n } from "@/providers/i18n-provider";

export const LocaleSwitcher = () => {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-none font-mono text-[10px]">
      <span className="text-slate-500 tracking-tighter">LOCALE_SYNC:</span>
      <button
        onClick={() => setLocale("en")}
        className={`hover:text-indigo-400 transition-colors ${locale === "en" ? "text-indigo-400 font-bold" : "text-slate-600"}`}
      >
        EN
      </button>
      <span className="text-white/10">/</span>
      <button
        onClick={() => setLocale("pl")}
        className={`hover:text-indigo-400 transition-colors ${locale === "pl" ? "text-indigo-400 font-bold" : "text-slate-600"}`}
      >
        PL
      </button>
      <span className="text-white/10">/</span>
      <button
        onClick={() => setLocale("vi")}
        className={`hover:text-indigo-400 transition-colors ${locale === "vi" ? "text-indigo-400 font-bold" : "text-slate-600"}`}
      >
        VI
      </button>
    </div>
  );
};
