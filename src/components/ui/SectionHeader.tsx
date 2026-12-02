interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  intro,
  dark = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.28em] ${
          dark ? "text-[#d7b5b6]" : "text-[#8f6f73]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-serif-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl ${
          dark ? "text-[#fcf8f7]" : "text-[#22211f]"
        }`}
      >
        {heading}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-base leading-8 sm:text-lg ${
            dark ? "text-[#ead7d7]" : "text-[#5c5250]"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
