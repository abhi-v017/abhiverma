"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import aboutImg from "@/assets/about.png";
import { FileText, BookOpen } from "lucide-react";
import { ResourcesModal } from "./ResourcesModal";
import { SOCIAL_HANDLES } from "./Footer";
import { ThemeSwitcher } from "./ThemeSwitcher";

export const Hero = () => {
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  return (
    <section id="home" className="w-full">
      {/* Sketch-Paper Full-Width Hero Frame */}
      <div className="relative rounded-3xl border border-dashed border-ink/20 dark:border-white/20 bg-paper/45 dark:bg-[#201D1A]/55 p-5 sm:p-10 md:p-12 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 overflow-hidden">
        {/* Compact Mobile Pull-Rope Inside Top-Right of Hero Card */}
        <ThemeSwitcher variant="mobile" />

        {/* Written Content */}
        <div className="w-full lg:flex-1 flex flex-col items-start min-w-0">
          <span className="font-hand text-2xl sm:text-3xl text-terra dark:text-coral rotate-[-2deg] mb-1">
            hi, I'm
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-[5.25rem] font-serif font-bold mb-5 tracking-tight text-ink dark:text-white flex flex-wrap items-end gap-x-3 gap-y-1">
            Abhishek
            <span className="relative inline-block z-10 text-terra dark:text-coral after:content-[''] after:absolute after:bottom-1.5 md:after:bottom-3 after:-left-1.5 sm:after:-left-2 after:w-[106%] sm:after:w-[110%] after:h-[35%] after:bg-[#ECBCA8] dark:after:bg-[#C96F4C]/30 after:-z-10">
              Verma
            </span>
          </h1>

          <div className="inline-block border border-dashed border-terra rounded-[2rem] px-3.5 sm:px-5 py-1.5 md:py-2 font-hand text-ink dark:text-white text-lg sm:text-xl md:text-[1.35rem] mb-5 bg-[#FAF7F2]/80 dark:bg-[#1B1816]/80 rotate-[-1deg] shadow-sm">
            Full stack &amp; systems engineer, built in the real world
          </div>

          <p className="font-sans font-light text-ink-soft dark:text-neutral-300 mb-7 leading-[1.8] text-base md:text-[1.08rem] max-w-2xl">
            I build production-grade web applications, developer tools, and distributed systems. No buzzwords—just solid engineering, scalable architecture, and clean code that solves real-world problems.
          </p>

          {/* Home Section Action Buttons: Resume, Resources, Works */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 mb-5 w-full sm:w-auto">
            <Link
              href="/resume"
              className="btn inline-flex items-center justify-center gap-2"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsResourcesOpen(true)}
              className="btn ghost inline-flex items-center justify-center gap-2"
            >
              <BookOpen size={16} />
              <span>Resources</span>
            </button>
            <Link
              href="/#works"
              className="btn ghost inline-flex items-center justify-center gap-2"
            >
              <span>Explore Works</span>
            </Link>
          </div>

          {/* Mobile Social Strip (Sticky sidebar handles desktop) */}
          <div className="flex lg:hidden flex-wrap items-center gap-2 mb-5">
            {SOCIAL_HANDLES.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                title={item.name}
                aria-label={item.name}
                className="w-9 h-9 rounded-xl bg-[#FAF7F2] dark:bg-[#1B1816] border border-ink/15 dark:border-white/15 flex items-center justify-center text-ink-soft dark:text-neutral-300 hover:text-terra dark:hover:text-coral transition-colors"
              >
                <item.icon />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mt-1">
            <div className="bg-[#FAF7F2]/80 dark:bg-[#1B1816]/80 px-4 py-1.5 rounded-full flex items-center gap-1.5 border border-ink/15 dark:border-white/15 font-hand text-lg">
              <span className="text-terra dark:text-coral">Full-Stack</span>{" "}
              <span className="text-ink dark:text-white">&amp; Systems</span>
            </div>
            <div className="bg-[#FAF7F2]/80 dark:bg-[#1B1816]/80 px-4 py-1.5 rounded-full flex items-center gap-1.5 border border-ink/15 dark:border-white/15 font-hand text-lg">
              <span className="text-terra dark:text-coral">6+</span>{" "}
              <span className="text-ink dark:text-white">Shipped Projects</span>
            </div>
          </div>
        </div>

        {/* Right Polaroid Photo Block */}
        <div className="w-full lg:w-[34%] flex justify-center mt-4 lg:mt-0 shrink-0">
          <div className="polaroid tape-pink rotate-[2deg] sm:rotate-[3deg]">
            <div className="relative w-[215px] sm:w-[275px] h-[270px] sm:h-[345px]">
              <Image
                src={aboutImg}
                alt="Abhishek Verma"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-3 -left-2 sm:-left-5 bg-[#A9B89E] text-white font-hand text-lg sm:text-xl px-3.5 sm:px-4 py-1 rounded-lg -rotate-6 shadow-md border border-white/20 z-20">
              AI obsessed ✨
            </div>
          </div>
        </div>
      </div>

      {/* Floating Resources Card Modal */}
      <ResourcesModal
        isOpen={isResourcesOpen}
        onClose={() => setIsResourcesOpen(false)}
      />
    </section>
  );
};
