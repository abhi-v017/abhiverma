"use client";

import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Github, 
  ExternalLink, 
  Sparkles, 
  Terminal, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  Code2,
  Images,
  Flame
} from "lucide-react";

export interface ProjectData {
  id: number;
  icon: string;
  title: string;
  tagline: string;
  desc: string;
  longDesc?: string;
  tech: string;
  tags: string[];
  features: string[];
  architecture?: string;
  link: string;
  liveUrl?: string;
  tape: string;
  inProgress: boolean;
  image?: StaticImageData;
  screenshots?: { url: string; label: string }[];
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [activeTab, setActiveTab] = useState<"preview" | "architecture">("preview");
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);

  // Handle ESC key press & lock body scroll when modal is open
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  // Reset states when active project changes
  useEffect(() => {
    setActiveTab("preview");
    setActiveScreenshotIdx(0);
  }, [project]);

  if (!project) return null;

  const currentScreenshot = project.screenshots && project.screenshots[activeScreenshotIdx];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-ink/60 dark:bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", damping: 26, stiffness: 320 }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#EBDFC9] dark:bg-[#25221F] border border-ink/15 dark:border-white/15 shadow-2xl p-5 sm:p-8 md:p-10 text-ink dark:text-white"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.16\'/%3E%3C/svg%3E")',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Washi Tape Strip */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-36 h-7 -rotate-1 shadow-sm pointer-events-none z-20"
            style={{
              background:
                "repeating-linear-gradient(45deg, rgba(224,169,81,.6) 0 8px, rgba(224,169,81,.4) 8px 16px)",
            }}
          />

          {/* Top Corner Tape Accent */}
          <div
            className="hidden sm:block absolute -top-2.5 right-12 w-20 h-5 rotate-12 shadow-sm pointer-events-none opacity-80"
            style={{
              background:
                "repeating-linear-gradient(-45deg, rgba(169,184,158,.55) 0 6px, rgba(169,184,158,.35) 6px 12px)",
            }}
          />

          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 mb-6 pt-2">
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="font-hand text-2xl text-terra dark:text-coral -rotate-2 inline-block">
                  project dossier 📁
                </span>
                {project.inProgress ? (
                  <span className="font-hand text-sm px-3 py-0.5 rounded-full bg-paper dark:bg-[#1C1A18] text-terra border border-terra/30 shadow-sm rotate-1">
                    🚧 In Making
                  </span>
                ) : (
                  <span className="font-hand text-sm px-3 py-0.5 rounded-full bg-[#A9B89E]/20 text-[#546b43] dark:text-[#b4d69b] border border-[#A9B89E]/40 shadow-sm -rotate-1">
                    ✓ Shipped & Open
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-4xl md:text-5xl">{project.icon}</span>
                <div>
                  <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-ink dark:text-white">
                    {project.title}
                  </h2>
                  <p className="text-ink-soft dark:text-neutral-200 text-sm sm:text-base font-sans">
                    {project.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Vintage Close Button */}
            <button
              onClick={onClose}
              aria-label="Close project dossier"
              className="group p-2 sm:px-3 sm:py-1.5 rounded-full bg-paper/80 dark:bg-[#1E1B18] border border-ink/15 dark:border-white/20 text-ink-soft hover:text-ink dark:text-white/80 dark:hover:text-white transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center gap-1.5"
            >
              <span className="hidden sm:inline font-hand text-sm">esc</span>
              <X size={18} className="transition-transform group-hover:rotate-90" />
            </button>
          </div>

          {/* Tab Controls for Creative Media Showcase */}
          <div className="flex items-center gap-2 mb-6 border-b border-dashed border-ink/15 dark:border-white/15 pb-3 flex-wrap">
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-4 py-1.5 rounded-full font-hand text-lg transition-all flex items-center gap-2 ${
                activeTab === "preview"
                  ? "bg-terra text-white shadow-sm -rotate-1"
                  : "bg-paper/60 dark:bg-[#1E1B18] text-ink-soft dark:text-neutral-200 hover:text-ink dark:hover:text-white"
              }`}
            >
              <Sparkles size={16} /> Visual Showcase & Simulation
            </button>
            <button
              onClick={() => setActiveTab("architecture")}
              className={`px-4 py-1.5 rounded-full font-hand text-lg transition-all flex items-center gap-2 ${
                activeTab === "architecture"
                  ? "bg-terra text-white shadow-sm rotate-1"
                  : "bg-paper/60 dark:bg-[#1E1B18] text-ink-soft dark:text-neutral-200 hover:text-ink dark:hover:text-white"
              }`}
            >
              <Layers size={16} /> Architecture & Pipeline
            </button>
          </div>

          {/* Main Content Grid: Visual Showcase & Dossier Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Visual Showcase (7 cols on desktop) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {activeTab === "preview" ? (
                <div className="relative">
                  {/* Polaroid Frame Container */}
                  <div className="relative p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#1C1A18] shadow-md border border-ink/10 dark:border-cream/10 transition-transform">
                    {/* Corner Washi Tape */}
                    <div
                      className="absolute -top-3 -left-3 w-20 h-6 -rotate-12 shadow-sm pointer-events-none z-10"
                      style={{
                        background:
                          "repeating-linear-gradient(45deg, rgba(232,183,168,.7) 0 6px, rgba(232,183,168,.4) 6px 12px)",
                      }}
                    />

                    {/* Screenshot Viewer (if multiple screenshots exist) */}
                    {project.screenshots && project.screenshots.length > 0 ? (
                      <div>
                        <div className="relative w-full aspect-video sm:aspect-[16/10] overflow-hidden rounded-lg bg-[#0F0E0D] border border-ink/10 flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={currentScreenshot?.url}
                            alt={currentScreenshot?.label || project.title}
                            className="w-full h-full object-contain sm:object-cover object-top hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        </div>

                        {/* Screenshot Switcher Pills */}
                        {project.screenshots.length > 1 && (
                          <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                            <span className="font-hand text-xs text-ink-soft dark:text-neutral-300 mr-1 flex items-center gap-1">
                              <Images size={12} /> views:
                            </span>
                            {project.screenshots.map((s, idx) => (
                              <button
                                key={s.label}
                                onClick={() => setActiveScreenshotIdx(idx)}
                                className={`text-xs px-2.5 py-1 rounded-full transition-all font-sans ${
                                  activeScreenshotIdx === idx
                                    ? "bg-terra text-white font-medium shadow-sm"
                                    : "bg-paper dark:bg-[#25221F] text-ink-soft dark:text-neutral-300 hover:text-ink dark:hover:text-white border border-ink/10 dark:border-white/10"
                                }`}
                              >
                                {s.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : project.image ? (
                      /* Local Static Image Asset (e.g. Blynk) */
                      <div className="relative w-full aspect-video sm:aspect-[16/10] overflow-hidden rounded-lg bg-[#0F0E0D] border border-ink/5">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover object-top hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      /* Creative Interactive & Themed Visual Mockup */
                      <CreativeMockup project={project} />
                    )}

                    {/* Polaroid Bottom Caption */}
                    <div className="mt-3 flex items-center justify-between text-xs sm:text-sm font-hand text-ink-soft dark:text-neutral-300 pt-1 border-t border-dashed border-ink/10 dark:border-white/15">
                      <span>{currentScreenshot?.label || project.title} · live artifact</span>
                      <span className="text-terra dark:text-coral">scrapbook preview ✍️</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Architecture & Flow Card */
                <div className="relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1C1A18] shadow-md border border-ink/10 dark:border-white/10 font-mono text-xs sm:text-sm">
                  <div
                    className="absolute -top-3 left-8 w-24 h-5 rotate-2 shadow-sm pointer-events-none"
                    style={{
                      background:
                        "repeating-linear-gradient(45deg, rgba(169,184,158,.7) 0 6px, rgba(169,184,158,.4) 6px 12px)",
                    }}
                  />
                  <div className="flex items-center gap-2 mb-4 text-terra dark:text-coral font-bold font-sans">
                    <Terminal size={16} />
                    <span>System Data Flow & Topology</span>
                  </div>

                  <div className="p-4 rounded-xl bg-paper/60 dark:bg-[#121110] border border-ink/10 dark:border-white/10 leading-relaxed text-ink/90 dark:text-white overflow-x-auto">
                    <pre className="whitespace-pre font-mono text-xs">
{project.architecture || `[Client UI] ──(REST/Events)──> [Backend Node Engine]
      │                                │
      ▼                                ▼
[React Components]             [Data Layer / Cache]`}
                    </pre>
                  </div>

                  <div className="mt-4 space-y-2 font-sans text-sm text-ink-soft dark:text-neutral-200">
                    <p className="flex items-start gap-2">
                      <span className="text-terra font-bold">→</span>
                      <span><strong>State Integrity:</strong> Strict boundary isolation with deterministic execution pipelines.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-terra font-bold">→</span>
                      <span><strong>Reliability:</strong> Fail-safe fallbacks preventing single points of failure across microservices.</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Tech Stack Pills */}
              <div className="mt-2">
                <span className="text-xs uppercase tracking-wider font-bold text-accent dark:text-coral block mb-2">
                  Built with & Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-paper dark:bg-[#1C1A18] border border-ink/10 dark:border-white/15 text-ink/80 dark:text-white"
                    >
                      #{tag}
                    </span>
                  ))}
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-terra/15 text-terra border border-terra/30">
                    {project.tech}
                  </span>
                </div>
              </div>
            </div>

            {/* Dossier Details & Actions (5 cols on desktop) */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-accent dark:text-coral block mb-2">
                  Overview & Engineering Notes
                </span>
                <p className="text-ink/90 dark:text-white leading-relaxed font-sans text-sm sm:text-base mb-6">
                  {project.longDesc || project.desc}
                </p>

                {/* Key Features Bullet List */}
                <span className="text-xs uppercase tracking-wider font-bold text-accent dark:text-coral block mb-2.5">
                  Core Highlights
                </span>
                <ul className="space-y-2.5 text-sm text-ink-soft dark:text-neutral-200">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-snug">
                      <CheckCircle2
                        size={16}
                        className="text-terra dark:text-coral shrink-0 mt-0.5"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-dashed border-ink/15 dark:border-white/15 space-y-3">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn w-full text-center flex items-center justify-center gap-2 group shadow-md"
                  >
                    <Github size={18} />
                    <span>Explore on GitHub</span>
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <div className="w-full text-center py-2.5 px-4 rounded-full bg-paper/60 dark:bg-[#1E1B18] border border-dashed border-terra/40 text-terra font-hand text-lg">
                    ⚡ Codebase being polished · Coming soon!
                  </div>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn ghost w-full text-center flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* Creative Themed Visual Mockups for Projects without static screenshots     */
/* -------------------------------------------------------------------------- */

const CreativeMockup = ({ project }: { project: ProjectData }) => {
  switch (project.id) {
    case 1: // RepoLenz (VS Code Visual Dependency Graph & AST Explorer)
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-xl bg-[#0F1117] text-[#93C5FD] p-3.5 sm:p-5 flex flex-col justify-between font-mono text-[11px] sm:text-xs border border-white/10 shadow-inner select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-neutral-400 font-sans text-xs flex items-center gap-1.5 ml-1">
                <span className="text-terra dark:text-coral font-bold">RepoLenz</span>
                <span className="text-neutral-600">|</span>
                <span className="text-neutral-300">workspace.dag.tsx</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                ✓ 0 Cycles Detected
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 hidden sm:inline-block">
                ⚡ Blast Radius: 4 nodes
              </span>
            </div>
          </div>

          {/* Simulated React Flow Visual Canvas */}
          <div className="relative my-2 py-3 px-2 rounded-lg bg-[#0A0C10] border border-white/5 flex-grow flex items-center justify-center overflow-hidden">
            {/* Background Grid Dots */}
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none" 
              style={{ 
                backgroundImage: "radial-gradient(#60A5FA 1px, transparent 1px)", 
                backgroundSize: "16px 16px" 
              }} 
            />

            {/* Interactive Graph Node Clusters */}
            <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-3">
              {/* Root Target Node */}
              <div className="px-3.5 py-1.5 rounded-xl bg-blue-600/20 border border-blue-400/60 text-white shadow-lg shadow-blue-500/10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="font-semibold text-xs text-blue-200">src/core/engine.ts</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/30 text-blue-300">target</span>
              </div>

              {/* Connecting Divergent Arrows */}
              <div className="flex items-center justify-around w-full text-neutral-500 text-[10px]">
                <span>↙ import</span>
                <span>↓ imports</span>
                <span>↘ re-exports</span>
              </div>

              {/* Downstream Child Nodes */}
              <div className="grid grid-cols-3 gap-2 w-full text-center">
                <div className="p-2 rounded-lg bg-neutral-900/90 border border-neutral-700/60 hover:border-blue-400/50 transition-colors">
                  <span className="text-amber-300 block font-medium truncate">parser/ast.ts</span>
                  <span className="text-[9px] text-neutral-400">AST Extractor</span>
                </div>
                <div className="p-2 rounded-lg bg-neutral-900/90 border border-emerald-500/40 hover:border-emerald-400 transition-colors">
                  <span className="text-emerald-300 block font-medium truncate">graph/dag.ts</span>
                  <span className="text-[9px] text-neutral-400">Cycle Checker</span>
                </div>
                <div className="p-2 rounded-lg bg-neutral-900/90 border border-purple-500/40 hover:border-purple-400 transition-colors">
                  <span className="text-purple-300 block font-medium truncate">views/canvas.tsx</span>
                  <span className="text-[9px] text-neutral-400">React Flow UI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
            <span className="text-neutral-300">AST Cache: 142 files in-memory (11ms)</span>
            <span className="text-terra dark:text-coral font-medium">100% Offline · Zero Telemetry</span>
          </div>
        </div>
      );

    case 2: // Markflow (Dual-engine Markdown Workspace & Live Split Preview)
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-xl bg-[#141416] text-neutral-200 p-3.5 sm:p-5 flex flex-col justify-between font-mono text-[11px] sm:text-xs border border-white/10 shadow-inner select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-neutral-300 font-sans text-xs ml-1 flex items-center gap-1.5">
                <span className="text-terra dark:text-coral font-bold">Markflow Studio</span>
                <span className="text-neutral-600">|</span>
                <span className="text-neutral-400">README.md · Split Mode</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Live AST: 0.3ms
              </span>
            </div>
          </div>

          {/* Split Pane Editor & Rendered Output */}
          <div className="grid grid-cols-2 gap-2.5 my-2 flex-grow overflow-hidden">
            {/* Left: Source Markdown Editor */}
            <div className="p-3 rounded-lg bg-[#0C0D0E] border border-white/5 font-mono text-[10px] sm:text-[11px] leading-relaxed text-neutral-300 flex flex-col justify-between">
              <div className="space-y-1">
                <p><span className="text-neutral-500">01</span> <span className="text-coral font-bold"># Distributed Pipeline</span></p>
                <p><span className="text-neutral-500">02</span> <span className="text-amber-300">&gt; High-concurrency Go + Gin backend</span></p>
                <p><span className="text-neutral-500">03</span> <span className="text-neutral-500">```go</span></p>
                <p><span className="text-neutral-500">04</span> <span className="text-blue-400">func</span> <span className="text-amber-200">RenderAST</span>(doc *Doc) <span className="text-emerald-400">error</span> &#123;</p>
                <p><span className="text-neutral-500">05</span>   <span className="text-blue-400">return</span> engine.Compile(doc)</p>
                <p><span className="text-neutral-500">06</span> &#125;</p>
                <p><span className="text-neutral-500">07</span> <span className="text-neutral-500">```</span></p>
              </div>
              <span className="text-[9px] text-neutral-500 border-t border-white/5 pt-1">Markdown Core v2.1</span>
            </div>

            {/* Right: Live Rendered Output */}
            <div className="p-3 rounded-lg bg-[#FAF7F2] dark:bg-[#1E1C1A] text-ink dark:text-neutral-100 border border-ink/10 dark:border-white/10 font-sans text-[10px] sm:text-[11px] flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-sm sm:text-base text-ink dark:text-white mb-1">
                  Distributed Pipeline
                </h4>
                <div className="pl-2 border-l-2 border-terra dark:border-coral text-ink-soft dark:text-neutral-300 italic mb-2 text-[10px]">
                  High-concurrency Go + Gin backend
                </div>
                <div className="p-2 rounded bg-paper dark:bg-[#121110] border border-ink/10 dark:border-white/5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  <span>func RenderAST(doc *Doc) error</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-ink-soft dark:text-neutral-400 border-t border-ink/10 dark:border-white/10 pt-1">
                <span>Words: 842 · Read: 3m</span>
                <span className="text-terra dark:text-coral font-bold">[PDF / HTML Export]</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
            <span>Backend: Go (Gin) microservice</span>
            <span className="text-emerald-400">VS Code Extension · Split Pane Sync</span>
          </div>
        </div>
      );

    case 3: // Blynk (Customizable Link-in-Bio Canvas)
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-xl bg-[#1A1816] text-neutral-200 p-3.5 sm:p-5 flex flex-col justify-between font-sans border border-white/10 shadow-inner select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-serif font-bold text-sm text-white">
                Blynk Creator Canvas · Live Preview
              </span>
            </div>
            <span className="font-hand text-terra dark:text-coral text-sm">
              Theme: Midnight Ember ✨
            </span>
          </div>

          {/* Center Mobile Simulator Frame */}
          <div className="my-2 flex justify-center items-center flex-grow">
            <div className="w-full max-w-[260px] sm:max-w-[280px] p-3 rounded-2xl bg-[#0F0E0D] border border-white/15 shadow-2xl flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-terra/20 border border-terra flex items-center justify-center font-serif font-bold text-sm text-terra mb-1.5">
                AV
              </div>
              <span className="font-bold text-xs text-white">@abhishek</span>
              <span className="text-[10px] text-neutral-400 mb-2.5">Code with Purpose · Full-Stack & Systems</span>

              {/* Draggable Reorderable Links */}
              <div className="space-y-1.5 w-full text-[11px]">
                <div className="p-2 rounded-xl bg-[#1C1A18] hover:bg-[#25221F] border border-white/10 text-white font-medium flex items-center justify-between transition-colors">
                  <span className="text-neutral-500 font-mono text-[9px]">⋮⋮</span>
                  <span>RepoLenz on Marketplace</span>
                  <span className="text-neutral-500 text-[9px]">↗</span>
                </div>
                <div className="p-2 rounded-xl bg-[#1C1A18] hover:bg-[#25221F] border border-white/10 text-white font-medium flex items-center justify-between transition-colors">
                  <span className="text-neutral-500 font-mono text-[9px]">⋮⋮</span>
                  <span>GitHub Repositories</span>
                  <span className="text-neutral-500 text-[9px]">↗</span>
                </div>
                <div className="p-2 rounded-xl bg-[#1C1A18] hover:bg-[#25221F] border border-white/10 text-white font-medium flex items-center justify-between transition-colors">
                  <span className="text-neutral-500 font-mono text-[9px]">⋮⋮</span>
                  <span>Distributed Systems Notes</span>
                  <span className="text-neutral-500 text-[9px]">↗</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
            <span>● Zustand Draft Store (In-Memory)</span>
            <span className="text-amber-400">Firestore Atomic Transactions</span>
          </div>
        </div>
      );

    case 4: // Distributed MapReduce
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-xl bg-[#0C0E14] text-[#38BDF8] p-3.5 sm:p-5 flex flex-col justify-between font-mono text-[11px] sm:text-xs border border-white/10 shadow-inner select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-neutral-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-[11px] text-neutral-300">
                coordinator@cluster:~/mapreduce$
              </span>
            </div>
            <span className="text-amber-400 font-bold text-[10px]">gRPC CLUSTER ACTIVE</span>
          </div>

          {/* Terminal Logs & Benchmarks */}
          <div className="space-y-1.5 py-2 text-neutral-300 font-mono text-[10px] sm:text-[11px] leading-relaxed">
            <p className="text-white">
              $ <span className="text-emerald-400">python3 run_demo.py --workers 3 --corpus 300k.txt</span>
            </p>
            <p className="text-neutral-400">[Coordinator] Master listening on gRPC port :50051</p>
            <p className="text-neutral-300">
              [Heartbeat] Worker 1 (pid: 4012), Worker 2 (pid: 4013), Worker 3 (pid: 4014) ACTIVE
            </p>
            <p className="text-amber-300">
              [Map Phase] M=8 partitions dispatched · 300,000 lines processed
            </p>
            <p className="text-neutral-300">
              [Fault-Tolerance] Worker 2 timeout ping: 0.3ms (threshold: 10.0s) · 0 crashes
            </p>
            <p className="text-emerald-400 font-bold">
              [Reduce Phase] Merged intermediate buckets into mr-out-*.txt [6.62s vs 1 worker 13.69s]
            </p>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
            <span>Protocol: Protocol Buffers v3</span>
            <span className="text-emerald-400 font-bold">Fault Tolerance & Sublinear Speedup</span>
          </div>
        </div>
      );

    case 5: // CacheMesh (Consistent Hashing Ring & Distributed In-Memory Cache)
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-xl bg-[#0D1117] text-[#7EE787] p-3.5 sm:p-5 flex flex-col justify-between font-mono text-[11px] sm:text-xs border border-white/10 shadow-inner select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-sans text-xs font-semibold">
                CacheMesh Cluster Monitor · Ring Topology
              </span>
            </div>
            <span className="text-amber-400 text-[10px] bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
              256 Virtual Nodes (vnodes)
            </span>
          </div>

          {/* Cluster Node Distribution Gauges */}
          <div className="my-2 p-2.5 rounded-lg bg-[#161B22] border border-white/5 space-y-2">
            <div className="text-[10px] text-neutral-400 flex justify-between">
              <span>Cluster Node Distribution</span>
              <span className="text-emerald-400">Balance: 99.4% uniform</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="p-1.5 rounded bg-black/40 border border-emerald-500/30">
                <span className="text-white block font-medium">Node A (Primary)</span>
                <span className="text-emerald-400">86 vnodes (33.5%)</span>
              </div>
              <div className="p-1.5 rounded bg-black/40 border border-blue-500/30">
                <span className="text-white block font-medium">Node B (Replica)</span>
                <span className="text-blue-400">85 vnodes (33.2%)</span>
              </div>
              <div className="p-1.5 rounded bg-black/40 border border-purple-500/30">
                <span className="text-white block font-medium">Node C (Primary)</span>
                <span className="text-purple-400">85 vnodes (33.3%)</span>
              </div>
            </div>

            {/* Live Operations Stream */}
            <div className="text-[10px] font-mono space-y-1 text-neutral-300 pt-1 border-t border-white/5">
              <p><span className="text-blue-400">SET</span> session:usr_9120 &rarr; Hash <span className="text-amber-300">0x8F3A2B</span> &rarr; routed to <span className="text-emerald-400">Node B</span> [0.12ms]</p>
              <p><span className="text-emerald-400">GET</span> session:usr_9120 &rarr; <span className="text-emerald-300 font-bold">CACHE HIT</span> (0.08ms) · Replicated to Node C</p>
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
            <span>Dual Eviction: LRU + TTL Sweep</span>
            <span className="text-emerald-400">Sub-Millisecond Wire Protocol</span>
          </div>
        </div>
      );

    case 6: // Vibin (Ambient Collaborative Soundscape & Real-Time Audio)
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-xl bg-[#171412] text-neutral-200 p-3.5 sm:p-5 flex flex-col justify-between font-sans border border-white/10 shadow-inner select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎧</span>
              <span className="font-serif font-bold text-sm text-white">
                Vibin Room: #deep-work-cafe
              </span>
            </div>
            <span className="font-hand text-terra dark:text-coral text-sm">
              4 developers vibing in sync ☕
            </span>
          </div>

          {/* Soundboard Sliders & Spectrum Visualizer */}
          <div className="my-2 p-3 rounded-lg bg-[#0F0D0C] border border-white/5 flex flex-col justify-between flex-grow">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-neutral-900/80 border border-white/5 flex flex-col items-center">
                <span className="text-sm mb-1">🌧️</span>
                <span className="text-[10px] text-neutral-300 font-medium">Rainfall</span>
                <span className="text-[10px] text-terra dark:text-coral font-bold mt-1">78%</span>
              </div>
              <div className="p-2 rounded-lg bg-neutral-900/80 border border-white/5 flex flex-col items-center">
                <span className="text-sm mb-1">☕</span>
                <span className="text-[10px] text-neutral-300 font-medium">Cafe Ambience</span>
                <span className="text-[10px] text-terra dark:text-coral font-bold mt-1">52%</span>
              </div>
              <div className="p-2 rounded-lg bg-neutral-900/80 border border-white/5 flex flex-col items-center">
                <span className="text-sm mb-1">📻</span>
                <span className="text-[10px] text-neutral-300 font-medium">Vinyl Static</span>
                <span className="text-[10px] text-terra dark:text-coral font-bold mt-1">40%</span>
              </div>
              <div className="p-2 rounded-lg bg-neutral-900/80 border border-white/5 flex flex-col items-center">
                <span className="text-sm mb-1">🎹</span>
                <span className="text-[10px] text-neutral-300 font-medium">Lo-Fi Chords</span>
                <span className="text-[10px] text-terra dark:text-coral font-bold mt-1">68%</span>
              </div>
            </div>

            {/* Dynamic Equalizer Visualizer Bars */}
            <div className="mt-3 pt-2 border-t border-white/5 flex items-end justify-center gap-1.5 h-10">
              {[40, 65, 85, 50, 95, 70, 30, 80, 60, 90, 45, 75].map((h, idx) => (
                <div
                  key={idx}
                  className="w-2 rounded-t-sm bg-gradient-to-t from-terra to-coral opacity-90 transition-all duration-300"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
            <span>AudioContext: 44.1kHz · Spatial 2D Stereo</span>
            <span className="text-terra dark:text-coral">Real-Time WebSockets</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full aspect-video sm:aspect-[16/10] rounded-lg bg-paper dark:bg-[#1E1C1A] p-6 flex flex-col items-center justify-center text-center border border-ink/10 dark:border-cream/10">
          <Code2 size={36} className="text-terra mb-2" />
          <h4 className="font-serif font-bold text-base mb-1">{project.title}</h4>
          <p className="text-xs text-ink-soft dark:text-cream/60 max-w-xs">
            {project.desc}
          </p>
        </div>
      );
  }
};
