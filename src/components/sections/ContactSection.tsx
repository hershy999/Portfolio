"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import { CONTACT_CONTENT, SITE_CONFIG } from "@/config/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="pt-20 pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[38px] border border-[#ead7d7] bg-gradient-to-br from-white/90 to-[#fbf5f4]/95 p-7 shadow-[0_24px_60px_rgba(165,128,132,0.1)] sm:p-10 lg:p-12">
            <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8f6f73]">
                  {CONTACT_CONTENT.eyebrow}
                </p>
                <h2 className="font-serif-display mt-3 text-3xl font-semibold tracking-tight text-[#22211f] sm:text-4xl">
                  {CONTACT_CONTENT.heading}
                </h2>
                <p className="mt-4 text-base leading-8 text-[#5c5250]">
                  {CONTACT_CONTENT.intro}
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-4 rounded-[24px] border border-[#ead7d7] bg-white/75 p-4 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3e4e4] text-[#8f6f73]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6f73]">
                        Email
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#22211f]">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 rounded-[24px] border border-[#ead7d7] bg-white/75 p-4 backdrop-blur-md">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3e4e4] text-[#8f6f73]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6f73]">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#22211f]">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dcbfc0] bg-white/80 px-4 py-2 text-sm font-medium text-[#6b5a59] transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    LinkedIn
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dcbfc0] bg-white/80 px-4 py-2 text-sm font-medium text-[#6b5a59] transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-[34px] border border-[#4b4341] bg-[#22211f] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#c69898]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d7b5b6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ead7d7]" />
                  </div>
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#b89da0]">
                    {CONTACT_CONTENT.formFilename}
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#fcf8f7] placeholder:text-[#b89da0] focus:border-[#c69898] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="w-full rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#fcf8f7] placeholder:text-[#b89da0] focus:border-[#c69898] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about a Data Analyst role or project"
                      className="w-full rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#fcf8f7] placeholder:text-[#b89da0] focus:border-[#c69898] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-[#c69898] px-6 py-3 text-sm font-semibold text-[#22211f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#d7a8a8]"
                  >
                    Send Message
                  </button>

                  {submitted ? (
                    <p className="text-center text-xs text-[#a8c5a0]">
                      Opening your email client to send this message to{" "}
                      {SITE_CONFIG.email}.
                    </p>
                  ) : (
                    <p className="text-center text-xs text-[#b89da0]">
                      {CONTACT_CONTENT.formNote}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
