import { SKILLS_CONTENT } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={SKILLS_CONTENT.eyebrow}
            heading={SKILLS_CONTENT.heading}
            intro={SKILLS_CONTENT.intro}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_CONTENT.groups.map((group, index) => (
            <Reveal key={group.category} delayMs={index * 60}>
              <div className="flex h-full flex-col rounded-[28px] border border-[#ead7d7] bg-white/75 p-6 backdrop-blur-md shadow-[0_14px_34px_rgba(198,152,152,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(198,152,152,0.15)]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f6f73]">
                  {group.category}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#ead7d7] bg-[#f6efee]/80 px-3.5 py-1.5 text-sm font-medium text-[#22211f]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
