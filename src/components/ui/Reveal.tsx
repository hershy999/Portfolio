"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: delayMs / 1000,
        ease: EASE_CURVE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
