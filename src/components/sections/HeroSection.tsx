"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/config/portfolio";

gsap.registerPlugin(ScrollTrigger);

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const terminalRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !terminalRef.current || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(terminalRef.current, {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = prefersReducedMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE_CURVE },
        },
      };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-[#ead7d7] bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8f6f73]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8f6f73]" />
            {HERO_CONTENT.eyebrow}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-serif-display mt-6 text-[2.35rem] font-semibold leading-[1.1] tracking-tight text-[#22211f] sm:text-[2.95rem] lg:text-[3.5rem]"
          >
            {HERO_CONTENT.headlinePrefix}
            <span className="text-[#8f6f73]">{HERO_CONTENT.headlineAccent}</span>
            {HERO_CONTENT.headlineSuffix}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-[0.98rem] leading-[1.85] text-[#5c5250] sm:text-base"
          >
            {HERO_CONTENT.summary}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full bg-[#22211f] px-6 py-3 text-sm font-medium text-[#fcf8f7] transition duration-200 hover:-translate-y-0.5 hover:bg-[#35322f]"
            >
              {HERO_CONTENT.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center rounded-full border border-[#dcbfc0] bg-white/80 px-6 py-3 text-sm font-medium text-[#6b5a59] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
          >
            {HERO_CONTENT.coreChips.map((chip) => (
              <div
                key={chip.label}
                className="rounded-2xl border border-[#c69898]/30 bg-[#c69898]/10 px-3.5 py-3 backdrop-blur-md transition duration-200 hover:-translate-y-0.5"
              >
                <p className="text-[10px] font-medium uppercase tracking-widest text-[#8f6f73]">
                  {chip.tag}
                </p>
                <p className="mt-1.5 text-[13px] font-semibold leading-snug text-[#22211f]">
                  {chip.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_CURVE }}
          className="hidden sm:block"
        >
          <div ref={terminalRef} className="relative mx-auto max-w-[34rem]">
            <div className="overflow-hidden rounded-[28px] border border-[#3a3230] bg-gradient-to-br from-[#1a1917] to-[#171614] shadow-[0_32px_80px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#141312] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#c69898]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d7b5b6]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ead7d7]" />
                </div>
                <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#b89da0]">
                  {HERO_CONTENT.terminal.filename}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#a8c5a0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a8c5a0]" />
                  {HERO_CONTENT.terminal.status}
                </span>
              </div>

              <div className="p-6">
                <pre className="font-mono-code overflow-x-auto text-[13px] leading-7 text-[#ead7d7]">
                  {HERO_CONTENT.terminal.queryLines.map((line, index) => (
                    <div key={line} className="flex gap-4">
                      <span className="select-none text-[#6d6462]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <code>{line}</code>
                    </div>
                  ))}
                </pre>

                <div className="mt-6 rounded-2xl border border-white/10 bg-[#141312] p-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b89da0]">
                    <span>Profile Summary</span>
                    <span>{SITE_CONFIG.name}</span>
                  </div>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    {HERO_CONTENT.terminal.outputRows.map((row) => (
                      <div
                        key={row.metric}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-[#b89da0]">{row.metric}</dt>
                        <dd className="font-mono-code text-[#fcf8f7]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
