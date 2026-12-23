"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TechStack } from "@/components/TechStack";
import { Works } from "@/components/Works";
import { Footer, SOCIAL_HANDLES } from "@/components/Footer";
import { ResourcesModal } from "@/components/ResourcesModal";
import Link from "next/link";
import { FileText, Mail, BookOpen } from "lucide-react";

export default function Home() {
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  return (
    <div className="w-full px-3 sm:px-6 lg:pl-6 lg:pr-16 py-5 sm:py-8 space-y-7 sm:space-y-10 overflow-x-hidden">
      {/* Main Content Wrapper with Sticky Left Social Sidebar (stops before Contact section) */}
      <div className="flex items-start gap-5 lg:gap-7">
        {/* Sticky Left Social Media Rail (Desktop) */}
        <aside
          aria-label="Social Media Sidebar"
          className="hidden lg:flex sticky top-6 self-start flex-col items-center gap-4 py-5 px-2.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#1B1816] border border-dashed border-ink/20 dark:border-white/20 shadow-sm shrink-0 z-30"
        >
          <span
            className="font-hand text-sm text-terra dark:text-coral tracking-wider uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            social media
          </span>

          <div className="w-5 h-px border-t border-dashed border-ink/20 dark:border-white/20" />

          <div className="flex flex-col gap-2.5">
            {SOCIAL_HANDLES.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${item.name} (${item.handle})`}
                aria-label={`${item.name} (${item.handle})`}
                className="w-9 h-9 rounded-xl bg-paper dark:bg-[#26221E] border border-ink/10 dark:border-white/15 flex items-center justify-center text-ink-soft dark:text-neutral-300 hover:text-terra dark:hover:text-coral hover:border-terra/50 hover:scale-110 transition-all duration-200"
              >
                <item.icon />
              </a>
            ))}
          </div>
        </aside>

        {/* Full-Width Section Stack */}
        <div className="flex-1 min-w-0 space-y-7 sm:space-y-10">
          {/* 1. Hero / Home Section */}
          <Hero />

          {/* 2. About Section */}
          <About />

          {/* 3. Tech Stack Section (Scroller + Which Tech Used in Which Project) */}
          <TechStack />

          {/* 4. Project Section (Clickable Project Cards -> Opens Project Details Card) */}
          <Works />
        </div>
      </div>

      {/* 5. Full-Width Contact Section & Social Media Handles */}
      <section id="contact" className="w-full">
        <div className="relative rounded-3xl border border-dashed border-ink/20 dark:border-white/20 bg-[#FAF7F2]/85 dark:bg-[#201D1A]/80 p-5 sm:p-10 md:p-12 shadow-sm text-center">
          {/* Center Washi Tape */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-7 -rotate-1 shadow-xs pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(45deg, rgba(224,169,81,.65) 0 6px, rgba(224,169,81,.35) 6px 12px)",
            }}
          />

          <span className="font-hand text-3xl text-terra dark:text-coral block mb-2 -rotate-2">
            let's talk 🌿
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 text-ink dark:text-white">
            Have an idea? Let's build it.
          </h2>
          <p className="text-ink-soft dark:text-neutral-300 mb-7 max-w-lg mx-auto text-base sm:text-lg">
            Available for full-time engineering roles, freelance projects, and open-source collaborations.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-3.5 mb-8 sm:mb-10">
            <a
              href="mailto:vermabhi.017@gmail.com"
              className="btn w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <Mail size={16} />
              <span>Email Me</span>
            </a>
            <Link
              href="/resume"
              className="btn ghost w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsResourcesOpen(true)}
              className="btn ghost w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <BookOpen size={16} />
              <span>Resources</span>
            </button>
          </div>

          {/* Social Media Handles Cluster */}
          <div className="pt-8 border-t border-dashed border-ink/15 dark:border-white/15">
            <span className="font-hand text-xl text-terra dark:text-coral block mb-4">
              social media handles
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-5xl mx-auto">
              {SOCIAL_HANDLES.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} (${item.handle})`}
                  className={`group relative inline-flex items-center gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-paper dark:bg-[#1B1816] border border-ink/15 dark:border-white/15 shadow-xs hover:shadow-md hover:-translate-y-1 hover:border-terra/60 dark:hover:border-coral/60 transition-all duration-300 cursor-pointer ${item.tilt}`}
                >
                  <div
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${item.color}20`,
                      color: item.color,
                    }}
                  >
                    <item.icon />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-ink-soft dark:text-neutral-400 group-hover:text-terra dark:group-hover:text-coral transition-colors">
                      {item.name}
                    </span>
                    <span className="text-xs sm:text-[13px] font-mono font-medium text-ink dark:text-white">
                      {item.handle}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer showSocials={false} />

      <ResourcesModal
        isOpen={isResourcesOpen}
        onClose={() => setIsResourcesOpen(false)}
      />
    </div>
  );
}
