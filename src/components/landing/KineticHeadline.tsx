"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface KineticHeadlineProps {
  masterText: string;
  words: string[];
}

export function KineticHeadline({ masterText, words }: KineticHeadlineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="relative h-24 flex items-center">
      <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
        {masterText}
        <span className="inline-flex justify-center items-baseline ml-4" style={{ minWidth: '300px' }}>
          <motion.span
            key={currentIndex}
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
          >
            {words[currentIndex]}
          </motion.span>
        </span>
      </h1>
    </div>
  );
}
