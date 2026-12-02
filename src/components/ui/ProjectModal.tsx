"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/config/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.3, ease: EASE_CURVE }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[30px] border border-white/15 bg-[#22211f] text-[#fcf8f7] shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#22211f]/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d7b5b6]">
                {project.category}
              </p>
              <button
                type="button"
                aria-label="Close case study"
                onClick={onClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#ead7d7] transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-serif-display text-2xl font-semibold tracking-tight text-[#fcf8f7] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#ead7d7] sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#151412]">
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-[#ead7d7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7b5b6]">
                    Business Problem
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-[#ead7d7]/90">
                    {project.businessProblem}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7b5b6]">
                    Analytical Approach
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-[#ead7d7]/90">
                    {project.analyticalApproach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7b5b6]">
                  Key Findings
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-7 text-[#ead7d7]/90">
                  {project.keyFindings.map((finding) => (
                    <li key={finding}>{finding}</li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#131211]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1a1816] px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#c69898]" />
                    <span className="h-2 w-2 rounded-full bg-[#d7b5b6]" />
                    <span className="h-2 w-2 rounded-full bg-[#ead7d7]" />
                  </div>
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#b89da0]">
                    {project.codeLabel}
                  </span>
                </div>
                <pre className="font-mono-code overflow-x-auto p-4 text-xs leading-6 text-[#ead7d7]">
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>

              <div className="flex justify-end pt-2">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c69898] px-6 py-2.5 text-sm font-semibold text-[#22211f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#d7a8a8]"
                >
                  Open GitHub Repository
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
