"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS_CONTENT, type ProjectItem } from "@/config/portfolio";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(
    () =>
      PROJECTS_CONTENT.items.filter((project) =>
        project.filterTags.includes(activeFilter)
      ),
    [activeFilter]
  );

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray<HTMLElement>(".project-media-reveal");
      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { scale: 1.06, opacity: 0.75 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [filteredProjects, prefersReducedMotion]);

  return (
    <section
      id="projects"
      className="bg-[#22211f] py-20 text-[#fcf8f7] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow={PROJECTS_CONTENT.eyebrow}
              heading={PROJECTS_CONTENT.heading}
              intro={PROJECTS_CONTENT.intro}
              dark
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div
              role="tablist"
              aria-label="Filter projects by technology"
              className="flex flex-wrap gap-2"
            >
              {PROJECTS_CONTENT.filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#22211f]"
                        : "border border-white/15 bg-white/5 text-[#ead7d7] hover:bg-white/10"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#c69898]"
                      />
                    ) : null}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div ref={gridRef} className="mt-12 grid gap-8 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97 }
                }
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: EASE_CURVE,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-white/20"
              >
                <div className="border-b border-white/10 bg-gradient-to-br from-[#c69898]/15 to-[#ead7d7]/5 p-5">
                  <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#151412]">
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      className="project-media-reveal aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 opacity-0 transition duration-300 group-hover:opacity-100"
                    >
                      <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#ead7d7]/75" />
                      <span className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-[#ead7d7]/75" />
                    </div>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-[18px] border border-white/10 bg-[#131211]">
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
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d7b5b6]">
                    {project.category}
                  </p>
                  <h3 className="font-serif-display mt-2.5 text-xl font-semibold leading-snug tracking-tight text-[#fcf8f7] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#ead7d7]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-[#ead7d7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm leading-6 text-[#ead7d7]/90">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d7b5b6]">
                        Business Problem
                      </h4>
                      <p className="mt-1">{project.businessProblem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d7b5b6]">
                        Key Findings
                      </h4>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4">
                        {project.keyFindings.slice(0, 2).map((finding) => (
                          <li key={finding}>{finding}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#c69898] px-5 py-2.5 text-sm font-semibold text-[#22211f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#d7a8a8]"
                    >
                      View Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#f3e4e4] transition duration-200 hover:-translate-y-0.5 hover:bg-white/10"
                    >
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
