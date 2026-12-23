"use client";

import Link from "next/link";

export const About = () => {
  return (
    <section id="about" className="w-full">
      <div className="relative rounded-3xl border border-dashed border-ink/20 dark:border-white/20 bg-[#FAF7F2]/80 dark:bg-[#201D1A]/75 p-5 sm:p-10 md:p-12 shadow-sm">
        {/* Top Washi Tape */}
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 -rotate-2 shadow-xs pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(45deg, rgba(169,184,158,.65) 0 6px, rgba(169,184,158,.35) 6px 12px)",
          }}
        />

        <div className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="font-hand text-2xl text-terra dark:text-coral -rotate-1 inline-block mb-1">
                about me ✍️
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-ink dark:text-white">
                A developer who loves solving problems
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 whitespace-nowrap font-hand text-lg px-4 py-1.5 rounded-full bg-paper dark:bg-[#2A2622] border border-ink/15 dark:border-white/15 text-terra dark:text-coral shadow-xs">
              <span>📍</span>
              <span>Kanpur, UP · India</span>
            </span>
          </div>

          <div className="text-ink-soft dark:text-neutral-300 space-y-4 leading-relaxed text-base sm:text-lg max-w-4xl">
            <p>
              I'm a full-stack and systems engineer with a deep passion for building things from scratch. I don't just write code; I architect systems that can scale—from AST-driven VS Code extensions and distributed caching meshes to real-time audio engines.
            </p>
            <p>
              With experience teaching C programming as a college instructor in Unnao and certifications in AI Fluency from Anthropic (Claude Academy) and IBM, I care deeply about strong fundamentals, clean architecture, and pragmatic AI integration.
            </p>
          </div>

          {/* Quick Scrapbook Tags */}
          <div className="flex flex-wrap gap-2.5 mt-6">
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-paper dark:bg-[#2A2622] border border-ink/10 dark:border-white/15 text-ink dark:text-neutral-200">
              B.Tech CSE · AKTU (2022–2026) · 7.54 CGPA
            </span>
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-paper dark:bg-[#2A2622] border border-ink/10 dark:border-white/15 text-ink dark:text-neutral-200">
              C Programming Instructor (Sep–Nov 2026)
            </span>
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-paper dark:bg-[#2A2622] border border-ink/10 dark:border-white/15 text-ink dark:text-neutral-200">
              Anthropic AI Fluency Certified
            </span>
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-paper dark:bg-[#2A2622] border border-ink/10 dark:border-white/15 text-ink dark:text-neutral-200">
              IBM AI Fundamentals
            </span>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8">
            <Link href="/resume" className="btn w-full sm:w-auto text-center">
              View Resume
            </Link>
            <a
              href="https://linkedin.com/in/vermabhi017"
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost w-full sm:w-auto text-center"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
