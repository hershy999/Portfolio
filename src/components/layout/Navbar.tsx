"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ASSETS } from "@/config/assets";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/portfolio";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const sectionIds = ["home", ...NAV_ITEMS.map((item) => item.href.slice(1))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#ead7d7]/70 bg-[#f6efee]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f6f73]"
        >
          <img
            src={ASSETS.profile.avatar}
            alt={ASSETS.profile.avatarAlt}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full border border-[#ead7d7] object-cover"
          />
          <span className="font-serif-display text-base font-semibold tracking-tight text-[#22211f]">
            {SITE_CONFIG.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f6f73] rounded-sm ${
                  isActive
                    ? "text-[#22211f]"
                    : "text-[#5c5250] hover:text-[#22211f]"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-[#8f6f73]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ead7d7] bg-white/80 text-[#22211f] transition hover:bg-white md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#ead7d7]/70 bg-[#f6efee]/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-white text-[#22211f] border border-[#ead7d7]"
                        : "text-[#5c5250] hover:bg-white/80 hover:text-[#22211f]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
