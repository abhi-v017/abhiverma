"use client";

import Link from "next/link";
import {
  Printer,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Globe,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Award,
  Briefcase,
  GraduationCap,
  FileDown,
} from "lucide-react";
import { Footer } from "@/components/Footer";

const DRIVE_RESUME_URL =
  "https://drive.google.com/file/d/1BQEOVJ9FVSI0HCvtOtxFb5H_hFxgUnNR/view?usp=drive_link";

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: "JavaScript, TypeScript, Python, SQL, C",
  },
  {
    label: "Frontend",
    items: "React.js, Next.js, HTML5, CSS3, Tailwind CSS",
  },
  {
    label: "Backend & Systems",
    items: "Node.js, Express.js, REST APIs, TCP Sockets, gRPC, Protocol Buffers",
  },
  {
    label: "Core CS",
    items: "OOP, DBMS, Operating Systems, Computer Networks",
  },
  {
    label: "Databases & Caching",
    items: "MongoDB, PostgreSQL, Prisma ORM, SQLite, Redis",
  },
  {
    label: "Tools & Technologies",
    items: "Git, GitHub, Docker, Linux, VS Code, Vitest",
  },
];

const RESUME_PROJECTS = [
  {
    name: "RepoLenz",
    subtitle: "Codebase Intelligence Tool · TypeScript, Node.js, SQLite",
    link: "https://github.com/abhi-v017/repolenz",
    live: "https://repolenz.onrender.com/",
    liveLabel: "repolenz.onrender.com",
    bullets: [
      "Built a codebase analysis tool in TypeScript and Node.js, shipped as a web app, npm CLI and VS Code extension.",
      "Implemented interactive dependency graphs with circular dependency detection and BFS-based impact analysis.",
    ],
  },
  {
    name: "Distributed MapReduce",
    subtitle: "Distributed Computing · Python, gRPC, Multiprocessing",
    link: "https://github.com/abhi-v017/distributed-mapreduce",
    bullets: [
      "Built a distributed MapReduce framework in Python using gRPC and Protocol Buffers.",
      "Implemented task scheduling, worker coordination, timeout detection and automatic task reassignment.",
    ],
  },
  {
    name: "Blynk",
    subtitle: "Link-in-bio Platform · Next.js, React, TypeScript, Firebase",
    link: "https://github.com/abhi-v017/blynk",
    live: "https://blynk-c835.onrender.com/",
    liveLabel: "blynk-c835.onrender.com",
    bullets: [
      "Developed a responsive platform with customizable themes and real-time profile previews.",
      "Integrated Firebase Authentication, Firestore, and Cloudinary; implemented drag-and-drop link management.",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "C Programming Instructor",
    organization: "Local College · Unnao, Uttar Pradesh",
    duration: "Sep 2026 – Nov 2026",
    bullets: [
      "Taught C programming fundamentals to first-year BCA students, covering concepts from beginner to intermediate level.",
      "Conducted practical coding sessions to help students understand programming concepts and develop logical thinking.",
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic (Claude Academy)",
  },
  {
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "IBM",
  },
];

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <main className="pt-10 md:pt-16 pb-16 px-4 sm:px-8 max-w-4xl mx-auto">
        {/* Top Action Bar (Hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-sans text-ink-soft dark:text-neutral-300 hover:text-terra dark:hover:text-coral transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={DRIVE_RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost inline-flex items-center gap-2 text-sm"
            >
              <FileDown size={16} />
              <span>Original PDF (Drive)</span>
            </a>
            <button
              type="button"
              onClick={handlePrint}
              className="btn inline-flex items-center gap-2 text-sm"
            >
              <Printer size={16} />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Main Resume Sheet */}
        <article className="relative rounded-3xl bg-[#FAF7F2] dark:bg-[#201D1A] border border-ink/15 dark:border-white/15 shadow-lg p-6 sm:p-10 md:p-12 print:shadow-none print:border-none print:p-0 print:bg-white">
          {/* Washi Tape Accent (Screen only) */}
          <div
            className="no-print absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-7 -rotate-1 shadow-xs pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(45deg, rgba(224,169,81,.65) 0 6px, rgba(224,169,81,.35) 6px 12px)",
            }}
          />

          {/* Resume Header */}
          <header className="border-b border-dashed border-ink/20 dark:border-white/20 pb-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="no-print font-hand text-xl text-terra dark:text-coral block mb-1">
                  curriculum vitae 📄
                </span>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-ink dark:text-white tracking-tight">
                  Abhishek Verma
                </h1>
                <p className="text-base sm:text-lg text-terra dark:text-coral font-medium mt-1">
                  Software Developer
                </p>
              </div>

              <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1.5 text-xs sm:text-sm text-ink-soft dark:text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-terra dark:text-coral shrink-0" />
                  Kanpur, India
                </span>
                <a
                  href="mailto:vermabhi.017@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-terra dark:hover:text-coral transition-colors"
                >
                  <Mail size={14} className="text-terra dark:text-coral shrink-0" />
                  vermabhi.017@gmail.com
                </a>
                <a
                  href="tel:+918923675163"
                  className="inline-flex items-center gap-1.5 hover:text-terra dark:hover:text-coral transition-colors"
                >
                  <Phone size={14} className="text-terra dark:text-coral shrink-0" />
                  +91 8923675163
                </a>
              </div>
            </div>

            {/* Social / Profile Links Strip */}
            <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-ink/10 dark:border-white/10 text-xs font-mono">
              <a
                href="https://linkedin.com/in/vermabhi017"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink dark:text-white hover:text-terra dark:hover:text-coral"
              >
                <Linkedin size={13} /> linkedin.com/in/vermabhi017
              </a>
              <span className="text-ink/30 dark:text-white/30">&middot;</span>
              <a
                href="https://github.com/abhi-v017"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink dark:text-white hover:text-terra dark:hover:text-coral"
              >
                <Github size={13} /> github.com/abhi-v017
              </a>
              <span className="text-ink/30 dark:text-white/30">&middot;</span>
              <a
                href="https://abhiverma.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink dark:text-white hover:text-terra dark:hover:text-coral"
              >
                <Globe size={13} /> abhiverma.vercel.app
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mb-7">
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-terra dark:text-coral mb-2">
              Professional Summary
            </h2>
            <p className="text-sm sm:text-base text-ink/90 dark:text-neutral-200 leading-relaxed">
              Computer Science graduate with hands-on experience building web applications, backend services, and developer tools using TypeScript, JavaScript, Node.js, Python, and React. Strong understanding of software development fundamentals, APIs, databases, and problem-solving.
            </p>
          </section>

          {/* Education */}
          <section className="mb-7">
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-terra dark:text-coral mb-3">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
              <div className="flex items-start gap-2">
                <GraduationCap size={16} className="text-terra dark:text-coral shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-ink dark:text-white">
                    Bachelor of Technology — Computer Science and Engineering
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-soft dark:text-neutral-300">
                    Dr. A.P.J. Abdul Kalam Technical University · CGPA: <strong className="text-ink dark:text-white">7.54 / 10</strong>
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-terra dark:text-coral shrink-0">
                Sep 2022 – Jul 2026
              </span>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mb-7">
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-terra dark:text-coral mb-3">
              Technical Skills
            </h2>
            <div className="space-y-2 text-sm">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className="flex flex-col sm:flex-row sm:gap-2">
                  <span className="font-semibold text-ink dark:text-white sm:w-44 shrink-0">
                    {group.label}:
                  </span>
                  <span className="text-ink-soft dark:text-neutral-300">
                    {group.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-7">
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-terra dark:text-coral mb-4">
              Projects
            </h2>
            <div className="space-y-5">
              {RESUME_PROJECTS.map((proj) => (
                <div
                  key={proj.name}
                  className="pb-4 border-b border-dashed border-ink/10 dark:border-white/10 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-ink dark:text-white inline">
                        {proj.name}
                      </h3>
                      <span className="text-xs text-ink-soft dark:text-neutral-400 sm:ml-2 block sm:inline">
                        {proj.subtitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono">
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-terra dark:text-coral hover:underline inline-flex items-center gap-1"
                      >
                        GitHub <ExternalLink size={11} />
                      </a>
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                        >
                          {proj.liveLabel || "Live"} <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-1.5 mt-2 text-xs sm:text-sm text-ink-soft dark:text-neutral-300">
                    {proj.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2
                          size={14}
                          className="text-terra dark:text-coral shrink-0 mt-1"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-7">
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-terra dark:text-coral mb-4">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <Briefcase size={15} className="text-terra dark:text-coral shrink-0" />
                      <h3 className="font-serif font-bold text-lg text-ink dark:text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs text-ink-soft dark:text-neutral-400">
                        · {exp.organization}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-terra dark:text-coral">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-1.5 mt-2 text-xs sm:text-sm text-ink-soft dark:text-neutral-300">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2
                          size={14}
                          className="text-terra dark:text-coral shrink-0 mt-1"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-terra dark:text-coral mb-3">
              Certifications
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-ink-soft dark:text-neutral-300">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="flex items-start gap-2.5">
                  <Award
                    size={15}
                    className="text-terra dark:text-coral shrink-0 mt-0.5"
                  />
                  <span>
                    <strong className="text-ink dark:text-white font-medium">
                      {cert.title}
                    </strong>{" "}
                    <span className="text-ink/50 dark:text-white/40">|</span>{" "}
                    <span>{cert.issuer}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}
