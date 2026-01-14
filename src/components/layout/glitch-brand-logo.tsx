"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useState } from "react";

export default function GlitchBrandLogo() {
  const [isGlitching, setIsGlitching] = useState(false);

  // Define glitch animation variants
  const glitchVariants = {
    initial: { x: 0, y: 0, scaleY: 1 },
    glitch: (i: number) => ({
      x: [0, -2, 2, -2, 2, 0], // Horizontal shift
      y: [0, 2, -2, 2, -2, 0], // Vertical shift
      scaleY: [1, 0.9, 1.1, 0.9, 1.1, 1], // Vertical squash/stretch
      transition: {
        duration: 0.1 * (Math.random() * 2 + 1), // Randomize duration for organic feel
        repeat: 1, // Glitch once per hover
        repeatType: "mirror" as const,
        ease: "easeOut" as const,
        delay: i * 0.05, // Stagger effect for letters
      },
    }),
  };

  const text = "SPROUTSLY".split("");

  return (
    <motion.div
      className="flex items-center gap-3 px-2 cursor-pointer"
      onMouseEnter={() => setIsGlitching(true)}
      onAnimationComplete={() => setIsGlitching(false)} // Reset glitch state after animation
    >
      {/* Logo Icon with subtle rotation */}
      <div className="relative flex h-10 w-10 items-center justify-center">
        <motion.div
          animate={isGlitching ? { rotate: [0, 10, -10, 0] } : {}} // More aggressive rotation on glitch
          transition={isGlitching ? { duration: 0.2, repeat: 1 } : {}}
          className="absolute inset-0 rounded-lg border border-purple-500/30 border-t-purple-500"
        />
        <Zap className="h-6 w-6 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" fill="currentColor" />
      </div>

      {/* Glitchy Text */}
      <motion.span className="flex text-xl font-black tracking-tighter text-white">
        {text.map((char, i) => (
          <motion.span
            key={i}
            variants={glitchVariants}
            initial="initial"
            animate={isGlitching ? "glitch" : "initial"}
            custom={i} // Pass index for staggered animation
            className="inline-block" // Essential for individual letter animation
            style={{ willChange: 'transform' }} // Optimize for animation performance
          >
            {char === " " ? "\u00A0" : char} {/* Preserve spaces */}
          </motion.span>
        ))}
      </motion.span>
    </motion.div>
  );
}
