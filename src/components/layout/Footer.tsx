import { SITE_CONFIG } from "@/config/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#ead7d7] bg-[#f6efee] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-[#6d6462] sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; {year} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="transition-colors hover:text-[#22211f]"
          >
            Email
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#22211f]"
          >
            LinkedIn
          </a>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#22211f]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
