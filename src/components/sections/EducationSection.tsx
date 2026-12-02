import { GraduationCap } from "lucide-react";
import { EDUCATION_CONTENT } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  return (
    <section id="education" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={EDUCATION_CONTENT.eyebrow}
            heading={EDUCATION_CONTENT.heading}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {EDUCATION_CONTENT.items.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 80}>
              <article className="relative flex h-full flex-col overflow-hidden rounded-[30px] border border-[#ead7d7] bg-white/75 p-7 backdrop-blur-md shadow-[0_16px_38px_rgba(198,152,152,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(198,152,152,0.16)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#c69898]/15 blur-2xl"
                />

                <div className="flex items-center justify-between gap-4">
                  {item.badgeSrc ? (
                    <img
                      src={item.badgeSrc}
                      alt={item.badgeAlt ?? ""}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-2xl border border-[#ead7d7] object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3e4e4] text-[#8f6f73]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                  )}

                  <span className="rounded-full border border-[#ead7d7] bg-[#f6efee] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8f6f73]">
                    {item.type}
                  </span>
                </div>

                <h3 className="font-serif-display mt-6 text-xl font-semibold text-[#22211f]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#8f6f73]">
                  {item.institution}
                </p>
                <p className="mt-3 text-sm leading-7 text-[#5c5250]">
                  {item.details}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
