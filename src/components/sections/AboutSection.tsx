import { ABOUT_CONTENT } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={ABOUT_CONTENT.eyebrow}
            heading={ABOUT_CONTENT.heading}
          />
          <div className="mt-6 space-y-4 text-base leading-8 text-[#5c5250]">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <div className="relative space-y-6">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 hidden w-px bg-gradient-to-b from-[#c69898] via-[#ead7d7] to-transparent sm:block"
          />
          {ABOUT_CONTENT.pillars.map((pillar, index) => (
            <Reveal key={pillar.step} delayMs={index * 70}>
              <div className="relative sm:pl-16">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#e7cfd0] bg-white/90 text-xs font-semibold tracking-wider text-[#8f6f73] shadow-sm sm:absolute sm:top-5 sm:left-0 sm:mb-0">
                  {pillar.step}
                </div>
                <div className="relative rounded-[26px] border border-[#f0dede] bg-gradient-to-br from-white/90 to-[#fbf5f4]/80 p-6 shadow-[0_16px_38px_rgba(198,152,152,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_46px_rgba(198,152,152,0.14)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-5 left-0 w-1 rounded-r-full bg-[#c69898]/70"
                  />
                  <h3 className="font-serif-display text-lg font-semibold text-[#22211f]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#5c5250]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
