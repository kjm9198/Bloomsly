"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SproutEIcon } from "./SproutEIcon";
import { X, Sparkles } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/providers/i18n-provider";

const ENCOURAGEMENTS: Record<"en" | "pl" | "vi", string[]> = {
  en: [
    "Cadet, the Neural Link is stable. Shall we start a mission?",
    "I've calculated a 98% success rate if you practice Loops today!",
    "XP levels in Sector B are currently peaking. Ready to farm?",
    "System idle... My circuits are getting bored. Let's code!",
    "Did you know? Pro users complete missions 40% faster. Just saying!",
  ],
  pl: [
    "Kadecie, łącze neuralne stabilne. Zaczynamy misję?",
    "Obliczyłem 98% skuteczności, jeśli dziś poćwiczysz pętle!",
    "Poziomy XP w Sektorze B są teraz najwyższe. Farma?",
    "System bezczynny... Moje obwody się nudzą. Kodujmy!",
    "Ciekawostka: Użytkownicy PRO kończą misje 40% szybciej.",
  ],
  vi: [
    "Cadet, liên kết neural ổn định. Bắt đầu nhiệm vụ chứ?",
    "Tôi tính ra 98% thành công nếu bạn luyện vòng lặp hôm nay!",
    "XP ở Khu B đang cao. Sẵn sàng farm?",
    "Hệ thống đang rảnh... Mạch của tôi đang chán. Hãy code!",
    "Bạn biết không? PRO hoàn thành nhiệm vụ nhanh hơn 40%.",
  ],
};

const DASHBOARD_NUDGES: Record<"en" | "pl" | "vi", string[]> = {
  en: [
    "Command Center standing by. Launch a mission from the Game Hub.",
    "You have momentum. Run one mission to keep your streak alive.",
  ],
  pl: [
    "Centrum dowodzenia gotowe. Uruchom misję z Game Hub.",
    "Masz tempo. Zagraj jedną misję, by utrzymać serię.",
  ],
  vi: [
    "Trung tâm chỉ huy sẵn sàng. Khởi động nhiệm vụ từ Game Hub.",
    "Bạn đang có đà. Chơi một nhiệm vụ để giữ chuỗi.",
  ],
};

const IDLE_TIMEOUT_MS = 60_000;
const INITIAL_NUDGE_MS = 5_000;
const PERIODIC_NUDGE_MS = 180_000;

export const ProactiveSproutE = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useI18n();
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const suggestions = useMemo(() => {
    if (pathname?.startsWith("/dashboard")) return DASHBOARD_NUDGES[locale];
    return ENCOURAGEMENTS[locale];
  }, [pathname, locale]);

  const triggerNudge = () => {
    const randomMsg = suggestions[Math.floor(Math.random() * suggestions.length)];
    setMessage(randomMsg);
    setIsVisible(true);

    if (autoHideTimer.current) clearTimeout(autoHideTimer.current);
    autoHideTimer.current = setTimeout(() => setIsVisible(false), 8000);
  };

  const resetIdleTimer = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(triggerNudge, IDLE_TIMEOUT_MS);
  };

  useEffect(() => {
    const initialTimer = setTimeout(triggerNudge, INITIAL_NUDGE_MS);
    const interval = setInterval(triggerNudge, PERIODIC_NUDGE_MS);

    const events = ["click", "keydown", "mousemove", "scroll", "touchstart"] as const;
    events.forEach((event) => window.addEventListener(event, resetIdleTimer));
    resetIdleTimer();

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (autoHideTimer.current) clearTimeout(autoHideTimer.current);
      events.forEach((event) => window.removeEventListener(event, resetIdleTimer));
    };
  }, [suggestions]);

  return (
    <div className="fixed bottom-14 right-6 z-[150] pointer-events-none">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="pointer-events-auto relative mb-4"
          >
            <div className="bg-[#0f172a] border border-indigo-500/40 p-4 rounded-none shadow-[0_0_30px_rgba(99,102,241,0.2)] max-w-[260px] relative">
              <div className="absolute bottom-[-10px] right-6 w-0 h-0 border-l-[10px] border-l-transparent border-t-[10px] border-t-indigo-500/40 border-r-[10px] border-r-transparent" />

              <button
                onClick={() => setIsVisible(false)}
                className="absolute top-1 right-1 text-slate-600 hover:text-white"
                aria-label="Close message"
              >
                <X size={12} />
              </button>

              <div className="flex gap-2 mb-2">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">
                  System Message
                </span>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                {message}
              </p>

              <button
                onClick={() => router.push("/game-hub")}
                className="mt-3 w-full py-2 bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-tighter text-white transition-all"
              >
                Open Mission Hub
              </button>
            </div>

            <div className="absolute -right-14 bottom-0">
              <SproutEIcon size="sm" isThinking={true} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
