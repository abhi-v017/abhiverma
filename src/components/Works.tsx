"use client";

import { useState } from "react";
import { ProjectModal, ProjectData } from "./ProjectModal";
import blyncImg from "@/assets/blync.png";
import { ArrowUpRight } from "lucide-react";

const PROJECTS: ProjectData[] = [
  {
    id: 1,
    icon: "🔍",
    title: "RepoLenz",
    tagline: "Interactive Codebase Architecture & Visual Dependency Graph Explorer",
    desc: "A developer tool & VS Code extension mapping source code dependencies into interactive visual graphs with blast-radius impact analysis and cycle detection.",
    longDesc: "RepoLenz eliminates architectural blindspots in modern codebases. Published on the VS Code Marketplace, it parses workspaces into Abstract Syntax Trees (AST) and renders interactive visual dependency DAGs directly inside an in-editor Webview powered by React Flow. Developers can simulate refactor blast radius to detect downstream regressions before pushing code, discover circular import chains, jump directly to symbols, and analyze module weight—100% privately and offline with zero telemetry.",
    tech: "TypeScript, VS Code API, React Flow, AST Parser, Node.js",
    tags: ["VS Code Extension", "React Flow", "AST Parser", "Codebase Intelligence", "DAG Graph"],
    features: [
      "Interactive Visual Architecture: Dynamically maps workspace folders and import chains into draggable React Flow DAGs",
      "Blast-Radius Impact Analysis: Visually traces which downstream files and modules break before refactoring",
      "Circular Dependency Detection: Pinpoints import cycles with instant red-flag diagnostics and path tracing",
      "Zero-Telemetry & 100% Offline: Local in-editor parsing guarantees proprietary workspace code never leaves the machine",
      "Deep Symbol Jump: Double-click nodes or symbol pills to jump directly to exact file lines inside VS Code",
      "Live File Watcher: Synchronizes in-memory graph instantaneously as files are created, renamed, or modified"
    ],
    architecture: `[VS Code Workspace Files] ──► [AST Parser & Import Extractor]
                                       │
                                       ▼
                         [In-Memory Dependency Graph (DAG)]
                                       │
           ┌───────────────────────────┴───────────────────────────┐
           ▼                                                       ▼
[Cycle & Blast-Radius Engine]                            [VS Code Webview Panel]
           │                                                       │
           ▼                                                       ▼
 [Diagnostics & Alerts]                                  [Interactive React Flow UI]`,
    link: "https://github.com/abhi-v017/repolenz",
    liveUrl: "https://marketplace.visualstudio.com/items?itemName=abekdev.repolenz",
    tape: "tape-blue",
    inProgress: false
  },
  {
    id: 2,
    icon: "📝",
    title: "Markflow",
    tagline: "High-Performance Markdown Authoring & Real-Time Publishing Pipeline",
    desc: "A dual-engine markdown ecosystem featuring a concurrent Go (Gin) backend, AST-driven live split preview, and a native VS Code extension.",
    longDesc: "Markflow is built for technical authors, engineering teams, and documentarians who find web markdown tools bloated and slow. It combines a lightweight, high-concurrency Go (Gin) microservice backend with a native VS Code extension and web editor powered by @markflow/markdown-core. Features sub-millisecond split-pane AST preview rendering, real-time reading telemetry and document hierarchy trees, automated grammar linting, inline asset upload pipelines, and clean PDF/HTML export generation with custom typography themes.",
    tech: "Go, Gin, TypeScript, VS Code API, Markdown AST, Tailwind CSS",
    tags: ["Go (Gin)", "Markdown AST", "VS Code Extension", "Fast Parser", "Publishing"],
    features: [
      "Concurrent Go (Gin) API: Handles lightning-fast document persistence, asset staging, and grammar pipelines",
      "Synchronized Split-Pane Live Preview: Sub-millisecond AST token rendering matching typing velocity",
      "Real-Time Document Telemetry: Live reading time, word count, flesch readability scores, and heading outline tree",
      "Syntax Highlighted Fenced Blocks: Rich highlighting across 40+ languages with one-click code copy",
      "Multi-Format Export Engine: Generates publication-ready standalone HTML bundles and styled PDFs",
      "Native VS Code Extension: Full workspace integration with custom keybindings and formatting shortcuts"
    ],
    architecture: `[Markdown Source (.md)] ──► [VS Code Extension / Web Editor]
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           ▼                                                   ▼
[Local AST Tokenizer & Preview]                    [Go + Gin Microservice Backend]
 (Split-pane instant render)                                   │
                                           ┌───────────────────┴───────────────────┐
                                           ▼                                       ▼
                                [Grammar & Linter Worker]              [HTML/PDF Export Pipeline]`,
    link: "https://github.com/abhi-v017/markflow",
    tape: "tape-pink",
    inProgress: false
  },
  {
    id: 3,
    icon: "🎨",
    title: "Blynk",
    tagline: "Customizable Link-in-Bio Creator Canvas with Live Preview",
    desc: "An expressive link-in-bio platform with tactile personalization, theme engines, drag-and-drop reordering, and live preview parity.",
    longDesc: "Unlike rigid one-column link lists, Blynk treats the creator profile as an expressive, customizable canvas. Engineered with Next.js 15 and Tailwind v4, it features an in-memory Zustand draft store, atomic username claiming via Firestore transactions, drag-and-drop link reordering (@dnd-kit), and a unified ProfileRenderer engine guaranteeing preview/publish parity.",
    tech: "Next.js 15, TypeScript, Tailwind v4, Zustand, Firebase",
    tags: ["Next.js 15", "Design System", "Zustand Store", "Firestore Trans.", "@dnd-kit"],
    features: [
      "Atomic username claiming: Firestore transaction guarantees 0 duplicate claims",
      "Unified ProfileRenderer engine ensuring 100% visual parity between preview & live page",
      "In-memory Zustand draft store with debounced ~700ms autosaving to Cloud Firestore",
      "Drag-and-drop link reordering powered by @dnd-kit with instant optimistic layout",
      "5 built-in aesthetic themes (Midnight Ember, Paper & Ink, Citrus Pop, Glass Grid, Mono)",
      "Full styling control: Google Fonts pairing, button shapes (sharp/soft/pill), and animations"
    ],
    architecture: `[Dashboard Editor (profile / links / theme)] ──► [Zustand Draft Store (in-memory)]
                                                           │
                                                           ▼ (renders instant pixels)
                                                 [ProfileRenderer Engine]
                                                           │
                                        ┌──────────────────┴──────────────────┐
                                        ▼                                     ▼
                           [Live Preview (Phone Frame)]             [Public Page /{username}]
                                        │
                         (Debounced ~700ms writes)
                                        ▼
                                 [Cloud Firestore]`,
    link: "https://github.com/abhi-v017/blynk",
    liveUrl: "https://aesthetix-lime.vercel.app/dashboard",
    tape: "tape-yellow",
    inProgress: false,
    image: blyncImg,
  },
  {
    id: 4,
    icon: "⚙️",
    title: "Distributed MapReduce",
    tagline: "Fault-Tolerant Distributed Data Processing Framework over gRPC",
    desc: "A from-scratch MapReduce engine over gRPC with worker heartbeat tracking, automatic failover, and benchmarked speedups.",
    longDesc: "Modeled after Google's MapReduce architecture, this framework distributes large-scale data processing jobs across worker processes over gRPC with Protocol Buffers. It features a central Coordinator managing task queues, deterministic intermediate hashing, a 10-second worker heartbeat timeout with automatic task reassignment, and proven benchmarks on 300,000+ line corpora.",
    tech: "Python 3, gRPC, Protocol Buffers, Concurrency, Matplotlib",
    tags: ["Distributed Systems", "gRPC", "Fault Tolerance", "Protobuf", "Concurrency"],
    features: [
      "Coordinator process managing map/reduce task assignment to worker processes over gRPC",
      "Automatic Fault Tolerance: 10s worker timeout triggers instant reassignment to healthy nodes",
      "Pluggable job architecture: supports WordCount and Inverted-Index without coordinator changes",
      "Benchmarked on 300,000-line corpora: 1 worker (13.69s) to 8 workers (6.62s) sublinear speedup",
      "Deterministic partition hashing: M map tasks produce R partition buckets cleanly",
      "Automated multi-process launcher (run_demo.py) generating per-worker diagnostic logs"
    ],
    architecture: `[Input Text Corpus] ──► [Coordinator Process (coordinator.py)]
                                  │
                  gRPC RPC calls  ▼ (Heartbeat check with 10s timeout)
            ┌─────────────────────┼─────────────────────┐
            ▼                     ▼                     ▼
     [Worker Process 1]    [Worker Process 2]    [Worker Process 3]
       (Map Phase)           (Map Phase)           (Reduce Phase)
            │                     │                     │
            └──────────────┬──────┴─────────────────────┘
                           ▼
            [mr-out-*.txt (word <TAB> count / inverted index)]`,
    link: "https://github.com/abhi-v017/distributed-mapreduce",
    tape: "tape-blue",
    inProgress: false,
    screenshots: [
      {
        url: "https://raw.githubusercontent.com/abhi-v017/distributed-mapreduce/main/benchmark.png",
        label: "Benchmark Speedup Chart"
      }
    ]
  },
  {
    id: 5,
    icon: "⚡",
    title: "CacheMesh",
    tagline: "Distributed In-Memory Caching Mesh with Consistent Hashing & Replication",
    desc: "A resilient, high-throughput in-memory distributed cache implementing consistent hashing rings, active partition replication, and LRU eviction.",
    longDesc: "CacheMesh is a fault-tolerant, horizontally scalable in-memory caching engine engineered to handle extreme read-heavy microservice workloads. Utilizing a consistent hashing ring with configurable virtual nodes (vnodes), it minimizes key redistribution to under 1/N on node additions or failures. Features primary-secondary partition replication, background gossip health monitoring, dual LRU/TTL memory-bound eviction sweeps, and sub-millisecond retrieval latency over a custom lightweight TCP protocol.",
    tech: "Node.js / TypeScript, Consistent Hashing, TCP Protocol, Docker, LRU Cache",
    tags: ["Distributed Cache", "Consistent Hashing", "High Availability", "Virtual Nodes", "TCP Protocol"],
    features: [
      "Consistent Hashing Ring with MD5/Murmur3 virtual nodes (vnodes) ensuring uniform key distribution",
      "Sub-millisecond retrieval latency with thread-safe in-memory key-value dictionary engine",
      "Active Replication & Auto-Failover: Primary nodes replicate to successor nodes to survive crashes",
      "Dual Memory Eviction: High-efficiency doubly-linked LRU eviction paired with TTL sweep ticks",
      "Self-Healing Cluster Gossip: Automatic node heartbeat checks and transparent topology discovery",
      "Custom TCP wire protocol and lightweight client SDK supporting get, set, delete, and ping"
    ],
    architecture: `[Client Request (GET/SET key)] ──► [CacheMesh Router / Client SDK]
                                            │
                             Consistent Hash Ring (MD5 / Murmur3)
                                            ▼
                      ┌─────────────────────┼─────────────────────┐
                      ▼                     ▼                     ▼
               [Cache Node A]        [Cache Node B]        [Cache Node C]
                 (Primary)             (Replica)             (Primary)
                      │                     │                     │
                      └─► [LRU Store]       └─► [LRU Store]       └─► [LRU Store]`,
    link: "https://github.com/abhi-v017/cachemesh",
    tape: "tape-yellow",
    inProgress: false
  },
  {
    id: 6,
    icon: "🎧",
    title: "Vibin",
    tagline: "Ambient Collaborative Soundscape & Real-Time Audio Session Engine",
    desc: "A real-time ambient soundscape generator and synchronized listening room built with Web Audio API, WebSockets, and spatial audio panning.",
    longDesc: "Vibin is an ambient audio sanctuary crafted for developers, creators, and remote teams entering deep work flow states. Built on the Web Audio API and real-time WebSockets, it allows users to weave custom soundscapes—layering binaural beats, generative rainfall, vinyl crackle, warmth filters, and lo-fi chords. Users can host or join synchronized multi-user vibe rooms, pan sound sources in 2D stereo space, and watch a real-time canvas spectrum analyzer bounce to the audio signal.",
    tech: "React, TypeScript, Web Audio API, WebSockets, Tailwind CSS, Framer Motion",
    tags: ["Web Audio API", "Real-Time", "WebSockets", "Spatial Audio", "Generative Sound"],
    features: [
      "Multi-Track Ambient Soundboard: Layer generative rain, crackling campfire, cafe murmur, and lo-fi pads",
      "Web Audio API Node Graph: Real-time biquad filtering, stereophonic spatial panning, and gain modulation",
      "Real-Time Listening Rooms: Synchronized playback and soundboard presets across users via WebSockets",
      "Dynamic Audio Visualizer: HTML5 Canvas frequency spectrum analyzer reacting dynamically to FFT output",
      "Deep Work Flow Timer: Integrated Pomodoro cycle altering acoustic intensity based on focus intervals",
      "Tactile UI Controls: Neumorphic rotary volume knobs, toggle switches, and warm dark mode palette"
    ],
    architecture: `[Web Audio Engine (AudioContext)]
       │
       ├─► [Generative Ambient Nodes (Rain / Chords / Noise)] ──► [Biquad Filter]
       ├─► [Synced Audio Stream (WebSockets / Socket.io)]     ──► [Stereo Panner]
       │                                                              │
       └──────────────────────────────┬───────────────────────────────┘
                                      ▼
                      [GainNode (Master Volume & EQ)]
                                      │
                      ┌───────────────┴───────────────┐
                      ▼                               ▼
            [AudioDestination (Speakers)]    [Canvas Spectrum Visualizer]`,
    link: "https://github.com/abhi-v017/vibin",
    tape: "tape-pink",
    inProgress: false
  }
];

export const Works = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section id="works" className="w-full">
      <div className="rounded-3xl border border-dashed border-ink/20 dark:border-white/20 bg-paper/35 dark:bg-[#201D1A]/45 p-5 sm:p-10 md:p-12 shadow-sm">
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-accent uppercase tracking-widest text-sm font-bold mb-2 block">
            selected works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold dark:text-white">
            Projects I'm building
          </h2>
          <p className="text-ink-soft dark:text-neutral-200 mt-4 max-w-xl mx-auto text-base sm:text-lg">
            Simple clickable project cards — pick any project below to open its full details card.
          </p>
          <span className="font-hand text-xl text-terra dark:text-coral inline-block mt-2 -rotate-1">
            click any card to open project details ✨
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`fcard ${project.tape} !p-6 flex flex-col justify-between group mt-2 relative cursor-pointer hover:-translate-y-1.5 transition-all duration-300 hover:shadow-lg dark:text-white`}
            >
              <div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl mb-2 group-hover:text-accent transition-colors flex items-center justify-between text-ink dark:text-white">
                  <span>{project.title}</span>
                  <ArrowUpRight
                    size={16}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-terra dark:text-coral shrink-0"
                  />
                </h3>

                <p className="text-ink-soft dark:text-neutral-200 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      
      <div className="text-center mt-12">
        <a 
          href="https://github.com/abhi-v017" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn shadow-md"
        >
          See all on GitHub
        </a>
      </div>
      </div>

      {/* Taped Project Dossier Gallery Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};
