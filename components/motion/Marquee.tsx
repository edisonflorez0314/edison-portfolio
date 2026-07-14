"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Marquee({
  children,
  duration = 28,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const content = (
    <div className="flex shrink-0 items-center gap-10 pr-10">{children}</div>
  );
  if (reduce) {
    return <div className={`flex overflow-hidden ${className}`}>{content}</div>;
  }
  return (
    <div className={`flex overflow-hidden ${className}`}>
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {content}
        {content}
      </motion.div>
    </div>
  );
}
