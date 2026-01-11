"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export type Language = "en" | "pl" | "vi";

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const languages = [
  { code: "en" as Language, label: "English", flag: "🇺🇸" },
  { code: "pl" as Language, label: "Polski", flag: "🇵🇱" },
  { code: "vi" as Language, label: "Tiếng Việt", flag: "🇻🇳" },
];

export function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="default"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/5 border-white/20 hover:bg-white/10 text-white backdrop-blur-xl gap-2"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">
          {languages.find((l) => l.code === currentLanguage)?.label}
        </span>
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full right-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-lg shadow-2xl overflow-hidden z-50"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onLanguageChange(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-white/10 transition-colors ${
                  currentLanguage === lang.code ? "bg-indigo-500/20 text-indigo-300" : "text-white"
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="font-medium">{lang.label}</span>
              </button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}
