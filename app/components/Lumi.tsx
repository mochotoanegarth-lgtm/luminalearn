"use client";

import { motion, useReducedMotion } from "framer-motion";

type LumiProps = { message: string; celebrate?: boolean; compact?: boolean };

export default function Lumi({ message, celebrate = false, compact = false }: LumiProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`lumi-companion${compact ? " lumi-compact" : ""}${celebrate ? " lumi-celebrate" : ""}`}
      role="img"
      aria-label={`Lumi says: ${message}`}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, ease: [0.22, 0.8, 0.25, 1] }}
    >
      <motion.svg
        className="lumi-companion-star"
        viewBox="0 0 120 120"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [-3, 3, -3], scale: celebrate ? [1, 1.08, 1] : 1 }}
        transition={{ duration: celebrate ? 1.2 : 3.4, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="lumiGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff08a" /><stop offset="100%" stopColor="#ffb84d" /></linearGradient>
        </defs>
        <path d="M60 7 73 39 108 42 82 65 90 101 60 82 30 101 38 65 12 42 47 39Z" fill="url(#lumiGold)" stroke="#e9a72e" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="47" cy="54" r="4" fill="#4a3478" /><circle cx="73" cy="54" r="4" fill="#4a3478" />
        <path d="M46 67 Q60 82 74 67" fill="none" stroke="#4a3478" strokeWidth="4" strokeLinecap="round" />
        <circle cx="35" cy="66" r="5" fill="#ff9a9a" /><circle cx="85" cy="66" r="5" fill="#ff9a9a" />
      </motion.svg>
      <div className="lumi-speech"><small>LUMI SAYS</small><p>{message}</p></div>
    </motion.div>
  );
}
