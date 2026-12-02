import { EXPERIENCE_CONTENT } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={EXPERIENCE_CONTENT.eyebrow}
            heading={EXPERIENCE_CONTENT.heading}
            intro={EXPERIENCE_CONTENT.intro}
          />
        </Reveal>

        <div className="relative mt-12 max-w-4xl space-y-8">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-7 hidden w-px bg-gradient-to-b from-[#c69898] via-[#ead7d7] to-transparent sm:block"
          />

          {EXPERIENCE_CONTENT.items.map((item, index) => (
            <Reveal key={item.company} delayMs={index * 80}>
              <div className="relative sm:pl-20">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#e7cfd0] bg-white/90 text-xs font-semibold tracking-wider text-[#8f6f73] shadow-sm sm:absolute sm:top-5 sm:left-0 sm:mb-0">
                  {item.step}
                </div>

                <article className="relative rounded-[30px] border border-[#f0dede] bg-gradient-to-br from-white/90 to-[#fbf5f4]/80 p-6 shadow-[0_16px_38px_rgba(198,152,152,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(198,152,152,0.16)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-6 left-0 w-1 rounded-r-full bg-[#c69898]"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-serif-display text-xl font-semibold text-[#22211f]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#8f6f73]">
                        {item.company}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#ead7d7] bg-[#f6efee] px-3.5 py-1 text-xs font-medium text-[#5c5250]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#5c5250]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-7 text-[#5c5250]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
