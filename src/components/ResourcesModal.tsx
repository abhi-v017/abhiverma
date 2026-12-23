"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  BookOpen,
  Map,
  Globe,
  Smartphone,
  Gamepad2,
  Settings,
  Laptop,
  BarChart3,
  FlaskConical,
  Bot,
  ShieldCheck,
} from "lucide-react";

interface ResourceItem {
  id: string;
  title: string;
  link: string;
  badgeColor: string;
  icon: JSX.Element;
}

const NOTES_ITEMS: ResourceItem[] = [
  {
    id: "c",
    title: "C Programming",
    link: "https://drive.google.com/file/d/13KgmHR0Fa7YYxfqFiUnFz1sSKgfV6svw/view?usp=drive_link",
    badgeColor: "#A8B9CC",
    icon: (
      <span className="font-mono font-bold text-sm text-[#5C7CFA]">C</span>
    ),
  },
  {
    id: "cpp",
    title: "C++",
    link: "https://drive.google.com/file/d/15l_GrINUGZw9CM0Tw-aupcgZzddkTAWN/view?usp=drive_link",
    badgeColor: "#00599C",
    icon: (
      <span className="font-mono font-bold text-xs text-[#00599C] dark:text-[#60A5FA]">
        C++
      </span>
    ),
  },
  {
    id: "java",
    title: "Java",
    link: "https://drive.google.com/file/d/1LiPc98X913p9VFDrBLHQMYyjOWBqjsDs/view?usp=drive_link",
    badgeColor: "#ED8B00",
    icon: (
      <span className="font-serif font-bold text-sm text-[#ED8B00]">☕</span>
    ),
  },
  {
    id: "python",
    title: "Python",
    link: "https://drive.google.com/file/d/1XRva9KJEogtlzc6YPfvysw1tprJ739qM/view?usp=drive_link",
    badgeColor: "#3776AB",
    icon: (
      <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none">
        <path
          d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9l.01 2h4.3v.6H6.1S3 6.2 3 10.6c0 4.4 2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.4s2.5 0 2.5-2.4V4.5S17.2 2 11.9 2zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9l-.01-2h-4.3v-.6h5.9s3.1.3 3.1-4.1c0-4.4-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.7s-2.5 0-2.5 2.4v3.2S6.8 22 12.1 22zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    id: "javascript",
    title: "JavaScript",
    link: "https://drive.google.com/file/d/1KeZA0vtDZPmJ16bek6GdpjMO1hIG7ghY/view?usp=drive_link",
    badgeColor: "#F7DF1E",
    icon: (
      <span className="font-mono font-bold text-xs px-1 rounded bg-[#F7DF1E] text-[#111]">
        JS
      </span>
    ),
  },
  {
    id: "html",
    title: "HTML",
    link: "https://drive.google.com/file/d/1NX85eDOuEgHaf9GuAnZzafCf3KUhyMsI/view?usp=drive_link",
    badgeColor: "#E34F26",
    icon: (
      <span className="font-mono font-bold text-[11px] text-[#E34F26]">
        &lt;/&gt;
      </span>
    ),
  },
  {
    id: "css",
    title: "CSS",
    link: "https://drive.google.com/file/d/1L78zIi62bfspGBBrZ1dHdsaaLBjGdlro/view?usp=drive_link",
    badgeColor: "#1572B6",
    icon: (
      <span className="font-mono font-bold text-xs text-[#1572B6] dark:text-[#60A5FA]">
        #
      </span>
    ),
  },
];

const ROADMAPS_ITEMS: ResourceItem[] = [
  {
    id: "web-dev",
    title: "Web Development",
    link: "https://drive.google.com/file/d/1AxPPDEVPoN60PVDjZWwecpCTNRAEcYcH/view?usp=drive_link",
    badgeColor: "#0EA5E9",
    icon: <Globe className="w-4 h-4 text-sky-500" />,
  },
  {
    id: "app-dev",
    title: "App Development",
    link: "https://drive.google.com/file/d/1pOue8-NVX60E34QUsAKTZihwNW3Qu9aY/view?usp=drive_link",
    badgeColor: "#6366F1",
    icon: <Smartphone className="w-4 h-4 text-indigo-500" />,
  },
  {
    id: "game-dev",
    title: "Game Development",
    link: "https://drive.google.com/file/d/1ERTrF0Jon_gY6cW9mq2iQew0m_xrfhke/view?usp=drive_link",
    badgeColor: "#EC4899",
    icon: <Gamepad2 className="w-4 h-4 text-pink-500" />,
  },
  {
    id: "devops",
    title: "DevOps",
    link: "https://drive.google.com/file/d/14YwIAuM_g_J0Q7ZExBZ0Xm8PDwUFLmJS/view?usp=drive_link",
    badgeColor: "#F59E0B",
    icon: <Settings className="w-4 h-4 text-amber-500" />,
  },
  {
    id: "software-eng",
    title: "Software Engineering",
    link: "https://drive.google.com/file/d/1xh3sdLRMv5SthX9eTZRJNdz5gq5pBENy/view?usp=drive_link",
    badgeColor: "#10B981",
    icon: <Laptop className="w-4 h-4 text-emerald-500" />,
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    link: "https://drive.google.com/file/d/1UsvQ2Yd_5rDVHA1gKaK-uFfqUTuIvubQ/view?usp=drive_link",
    badgeColor: "#8B5CF6",
    icon: <BarChart3 className="w-4 h-4 text-violet-500" />,
  },
  {
    id: "data-science",
    title: "Data Science",
    link: "https://drive.google.com/file/d/1HFhvwgyVpv_Rb4I6wIT34wB3_hQWAx5s/view?usp=drive_link",
    badgeColor: "#06B6D4",
    icon: <FlaskConical className="w-4 h-4 text-cyan-500" />,
  },
  {
    id: "ai-ml",
    title: "AI / ML Engineer",
    link: "https://drive.google.com/file/d/1l_6z4adQGtwn1vGhvPUx7AT1F9JKHiV8/view?usp=drive_link",
    badgeColor: "#C96F4C",
    icon: <Bot className="w-4 h-4 text-terra dark:text-coral" />,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    link: "https://drive.google.com/file/d/17hYDwF0S3yTDiFvxOkZJ52q9w4mzQTWq/view?usp=drive_link",
    badgeColor: "#EF4444",
    icon: <ShieldCheck className="w-4 h-4 text-rose-500" />,
  },
];

interface ResourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResourcesModal = ({ isOpen, onClose }: ResourcesModalProps) => {
  const [activeTab, setActiveTab] = useState<"notes" | "roadmaps">("notes");

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const items = activeTab === "notes" ? NOTES_ITEMS : ROADMAPS_ITEMS;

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

        {/* Floating Paper Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", damping: 26, stiffness: 320 }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-3xl max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#EBDFC9] dark:bg-[#25221F] border border-ink/15 dark:border-white/15 shadow-2xl p-4 sm:p-8 text-ink dark:text-white"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.16\'/%3E%3C/svg%3E")',
          }}
        >
          {/* Top Washi Tape */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-7 -rotate-1 shadow-sm pointer-events-none z-20"
            style={{
              background:
                "repeating-linear-gradient(45deg, rgba(224,169,81,.6) 0 8px, rgba(224,169,81,.4) 8px 16px)",
            }}
          />

          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-5 pt-2">
            <div>
              <span className="font-hand text-2xl text-terra dark:text-coral -rotate-2 inline-block mb-0.5">
                free guides 📚
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-ink dark:text-white">
                Resources Library
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resources modal"
              className="group p-2 sm:px-3 sm:py-1.5 rounded-full bg-paper/80 dark:bg-[#1E1B18] border border-ink/15 dark:border-white/20 text-ink-soft hover:text-ink dark:text-white/80 dark:hover:text-white transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span className="hidden sm:inline font-hand text-sm">esc</span>
              <X size={18} className="transition-transform group-hover:rotate-90" />
            </button>
          </div>

          {/* Tab Controls */}
          <div className="flex items-center gap-2 mb-6 border-b border-dashed border-ink/15 dark:border-white/15 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab("notes")}
              className={`px-4 py-1.5 rounded-full font-hand text-lg transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "notes"
                  ? "bg-terra text-white shadow-sm -rotate-1"
                  : "bg-paper/60 dark:bg-[#1E1B18] text-ink-soft dark:text-neutral-200 hover:text-ink dark:hover:text-white"
              }`}
            >
              <BookOpen size={15} />
              <span>Dev Notes</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("roadmaps")}
              className={`px-4 py-1.5 rounded-full font-hand text-lg transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "roadmaps"
                  ? "bg-terra text-white shadow-sm rotate-1"
                  : "bg-paper/60 dark:bg-[#1E1B18] text-ink-soft dark:text-neutral-200 hover:text-ink dark:hover:text-white"
              }`}
            >
              <Map size={15} />
              <span>Roadmaps</span>
            </button>
          </div>

          {/* Simple Small Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#1C1A18] border border-dashed border-ink/15 dark:border-white/15 shadow-xs hover:border-terra/50 dark:hover:border-coral/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Tech / Subject Logo Favicon */}
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-ink/10 dark:border-white/10"
                    style={{ backgroundColor: `${item.badgeColor}18` }}
                  >
                    {item.icon}
                  </div>

                  {/* Subject Name */}
                  <span className="font-serif font-bold text-sm sm:text-[15px] text-ink dark:text-white truncate">
                    {item.title}
                  </span>
                </div>

                {/* Notes / Roadmap Button */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-terra text-white hover:bg-coral text-xs font-sans font-medium transition-colors shadow-xs"
                >
                  <span>{activeTab === "notes" ? "Notes" : "View"}</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
