"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { Caveat, Roboto_Slab } from "next/font/google";

const slab = Roboto_Slab({ subsets: ["latin"] });
const hand = Caveat({ subsets: ["latin"] });

const PROJECT_NAME = "AlgoViz";
const TEAM = ["Your Name"];

const INK = "#14213d";
const PAPER = "#f4f8fb";

/* ------------------------------------------------------------------ */
/*  Hero figure: one snapshot of bubble sort, partway through          */
/* ------------------------------------------------------------------ */
// Same colours the real visualizer uses
const COLORS = {
  compare: "#ff5733",
  swap: "#ffcc00",
  done: "#4ade80",
  idle: "#4682b4",
};

const LEGEND = [
  { label: "being compared", color: COLORS.compare },
  { label: "being swapped", color: COLORS.swap },
  { label: "in its place", color: COLORS.done },
  { label: "waiting", color: COLORS.idle },
];

type Bezier = [number, number, number, number];
const EASE: Bezier = [0.22, 1, 0.36, 1];

// [value, colour] for each bar
const SNAPSHOT: [number, string][] = [
  [4, COLORS.idle],
  [9, COLORS.idle],
  [2, COLORS.idle],
  [7, COLORS.idle],
  [11, COLORS.idle],
  [5, COLORS.idle],
  [8, COLORS.compare],
  [3, COLORS.compare],
  [10, COLORS.idle],
  [6, COLORS.swap],
  [12, COLORS.swap],
  [1, COLORS.idle],
  [13, COLORS.done],
  [14, COLORS.done],
  [15, COLORS.done],
  [16, COLORS.done],
];

function HeroFigure() {
  const reduce = useReducedMotion();

  return (
    <figure className="relative">
      {/* handwritten note, large screens only */}
      <div
        aria-hidden="true"
        className={`${hand.className} pointer-events-none absolute -top-14 right-2 hidden items-start gap-1 text-2xl lg:flex`}
        style={{ color: INK, transform: "rotate(-3deg)" }}
      >
        <span className="pt-1">colours show what is happening</span>
        <svg width="54" height="56" viewBox="0 0 54 56" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 6 C 8 32, 26 46, 44 44" />
          <path d="M35 36 L45 44 L33 50" />
        </svg>
      </div>

      <div
        role="img"
        aria-label="Bar chart of bubble sort partway through: the largest four bars are already in place on the right"
        className="rounded-md border-2 bg-white p-5 sm:p-6 lg:-rotate-1"
        style={{ borderColor: INK }}
      >
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-lg font-bold" style={{ color: INK }}>
            Bubble Sort, partway through
          </p>
        </div>

        <div
          className="mt-6 flex h-56 items-end gap-1 border-b-2 sm:h-72 sm:gap-1.5"
          style={{ borderColor: INK }}
          aria-hidden="true"
        >
          {SNAPSHOT.map(([v, color], i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-[3px] border border-b-0"
              style={{
                height: `${6 + (v / 16) * 94}%`,
                backgroundColor: color,
                borderColor: INK,
                transformOrigin: "bottom",
              }}
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.5 + i * 0.04, duration: 0.6, ease: EASE }}
            />
          ))}
        </div>
      </div>

      <figcaption
        className={`${hand.className} mt-5 flex flex-wrap gap-x-6 gap-y-1 text-xl`}
        style={{ color: INK }}
      >
        {LEGEND.map((l) => (
          <span key={l.label} className="flex items-center gap-2">
            <span
              className="inline-block h-4 w-4 rounded-[3px] border"
              style={{ backgroundColor: l.color, borderColor: INK }}
            />
            {l.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  Annotated picture of the visualizer page                           */
/* ------------------------------------------------------------------ */
function Pin({ n }: { n: number }) {
  return (
    <span
      className="absolute -left-3 -top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-sm font-bold text-white"
      style={{ backgroundColor: INK }}
    >
      {n}
    </span>
  );
}

const boxCls = "relative rounded border p-3";
const boxBorder = { borderColor: "rgba(20,33,61,0.4)" };
const line = "h-2 rounded-full bg-[#14213d]/15";

const WIRE_BARS: [number, string][] = [
  [30, COLORS.done],
  [45, COLORS.done],
  [55, COLORS.done],
  [40, COLORS.idle],
  [75, COLORS.compare],
  [60, COLORS.swap],
  [90, COLORS.idle],
  [50, COLORS.idle],
  [70, COLORS.idle],
  [35, COLORS.idle],
];

function Wireframe() {
  return (
    <div
      aria-hidden="true"
      className="rounded-md border-2 bg-white p-4 sm:p-5"
      style={{ borderColor: INK, color: INK }}
    >
      <div className={boxCls} style={boxBorder}>
        <Pin n={1} />
        <p className="text-sm font-bold">Controls</p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
          {["Generate New Array", "Enter Data", "Sort Array", "Pause"].map((l) => (
            <span
              key={l}
              className="rounded px-2 py-1 text-white"
              style={{ backgroundColor: INK }}
            >
              {l}
            </span>
          ))}
          <span className="ml-1 flex items-center gap-1.5">
            Speed
            <span className="h-1.5 w-14 rounded-full bg-[#14213d]/25" />
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-5 gap-4">
        <div className={`${boxCls} col-span-3`} style={boxBorder}>
          <Pin n={2} />
          <p className="text-sm font-bold">Bar Chart Visualization</p>
          <div className="mt-3 flex h-20 items-end gap-1 border-b" style={{ borderColor: INK }}>
            {WIRE_BARS.map(([h, c], i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[2px] border border-b-0"
                style={{ height: `${h}%`, backgroundColor: c, borderColor: INK }}
              />
            ))}
          </div>
        </div>
        <div className={`${boxCls} col-span-2`} style={boxBorder}>
          <Pin n={3} />
          <p className="text-sm font-bold">Steps Viewer</p>
          <div className="mt-3 space-y-2">
            <div className={`${line} w-full`} />
            <div className={`${line} w-4/5`} />
            <div className={`${line} w-full`} />
            <div className={`${line} w-3/5`} />
            <div className={`${line} w-4/5`} />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className={boxCls} style={boxBorder}>
          <Pin n={4} />
          <p className="text-sm font-bold">How it works</p>
          <div className="mt-3 space-y-2">
            <div className={`${line} w-full`} />
            <div className={`${line} w-5/6`} />
            <div className={`${line} w-2/3`} />
          </div>
        </div>
        <div className={boxCls} style={boxBorder}>
          <Pin n={5} />
          <p className="text-sm font-bold">Algorithm Code</p>
          <div className="mt-2 flex gap-2 text-[10px] sm:text-xs">
            <span className="border-b-2 font-semibold" style={{ borderColor: INK }}>
              Python
            </span>
            <span>Java</span>
            <span>C++</span>
          </div>
          <div className="mt-2 space-y-2">
            <div className={`${line} w-3/4`} />
            <div className={`${line} w-1/2 ml-3`} />
            <div className={`${line} w-2/3 ml-3`} />
          </div>
        </div>
      </div>
    </div>
  );
}

const CALLOUTS = [
  {
    title: "Controls",
    text: "Generate a random array or type in your own numbers, pick a speed, then play, pause or clear.",
  },
  {
    title: "Bar chart",
    text: "Bars change colour as they are compared, swapped and put in their final place.",
  },
  {
    title: "Steps viewer",
    text: "A written log of what the algorithm does at each step.",
  },
  {
    title: "How it works",
    text: "The idea in plain words, its time and space complexity, its good and bad sides, and where it is used.",
  },
  {
    title: "Algorithm code",
    text: "The same algorithm in Python, Java, C, C++, C# and JavaScript.",
  },
];

/* ------------------------------------------------------------------ */
/*  Algorithm list and roadmap                                         */
/* ------------------------------------------------------------------ */
const GROUPS = [
  {
    title: "Swap neighbours",
    items: [
      ["bubbleSort", "Bubble Sort"],
      ["gnomeSort", "Gnome Sort"],
      ["oddEvenSort", "Odd-Even Sort"],
      ["combSort", "Comb Sort"],
    ],
  },
  {
    title: "Build the sorted part one item at a time",
    items: [
      ["selectionSort", "Selection Sort"],
      ["insertionSort", "Insertion Sort"],
      ["shellSort", "Shell Sort"],
      ["cycleSort", "Cycle Sort"],
      ["heapSort", "Heap Sort"],
    ],
  },
  {
    title: "Split the problem up",
    items: [
      ["mergeSortTopDown", "Merge Sort (Top-Down)"],
      ["mergeSortBottomUp", "Merge Sort (Bottom-Up)"],
      ["quickSort", "Quick Sort"],
      ["introspectiveSort", "Introspective Sort"],
      ["timSort", "Tim Sort"],
    ],
  },
  {
    title: "Sort by digits and buckets",
    items: [
      ["radixSort", "Radix Sort"],
      ["bucketSort", "Bucket Sort"],
    ],
  },
  {
    title: "The unusual ones",
    items: [
      ["pancakeSort", "Pancake Sort"],
      ["bogoSort", "Bogo Sort"],
    ],
  },
];

const TODO = [
  {
    title: "Algorithm visualizer",
    text: "Done. This is what you are looking at.",
    done: true,
  },
  {
    title: "Online IDE",
    text: "Write and run code in the browser, without signing up.",
    done: false,
  },
  {
    title: "AI tutor",
    text: "Ask questions about the step you are looking at.",
    done: false,
  },
];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213d]";

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <main
      className={`${slab.className} overflow-x-hidden`}
      style={{ backgroundColor: PAPER, color: INK }}
    >
      {/* Hero, on graph paper */}
      <section
        className="relative"
        style={{
          backgroundImage:
            "linear-gradient(rgba(70,130,180,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(70,130,180,0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        {/* fade the grid out at the bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{ background: `linear-gradient(to bottom, transparent, ${PAPER})` }}
        />
        <div className="relative mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[1fr_1.05fr]">
          <motion.div
            variants={stagger}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            <motion.h1
              variants={rise}
              className="text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-6xl"
            >
              Watch sorting algorithms work, one step at a time.
            </motion.h1>
            <motion.p
              variants={rise}
              className="mt-6 max-w-[34rem] text-lg leading-relaxed text-slate-700"
            >
              Choose from 18 algorithms, type in your own numbers, and follow
              every comparison and swap, with the code on the same page.
            </motion.p>
            <motion.div
              variants={rise}
              className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <Link
                href="/Algorithms"
                className={`rounded-md px-6 py-3 font-semibold text-white transition-colors hover:bg-[#1f3560] ${focusRing}`}
                style={{ backgroundColor: INK }}
              >
                Open the visualizer
              </Link>
              <Link
                href="/HowTo"
                className={`font-semibold underline decoration-2 underline-offset-4 decoration-[#4682b4] hover:decoration-[#ff5733] ${focusRing}`}
              >
                How to use it
              </Link>
            </motion.div>
          </motion.div>

          <HeroFigure />
        </div>
      </section>

      {/* Annotated picture of the visualizer */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          What you get on every algorithm page
        </h2>
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.25fr_1fr]">
          <Wireframe />
          <ol className="space-y-6">
            {CALLOUTS.map((c, i) => (
              <li key={c.title} className="flex gap-4">
                <span
                  className={`${hand.className} w-6 shrink-0 text-3xl leading-none`}
                  style={{ color: "#ff5733" }}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold">{c.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-700">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The 18 algorithms, grouped by idea */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
          The 18 algorithms
        </h2>
        <p className="mt-3 max-w-xl text-slate-700">
          Grouped by the idea behind them. Pick any name to open it.
        </p>
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h3
                className={`${hand.className} text-2xl leading-tight`}
                style={{ color: "#2f6da3" }}
              >
                {g.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {g.items.map(([key, name]) => (
                  <li key={key}>
                    <Link
                      href={`/visualizer/${key}`}
                      className={`underline decoration-[#4682b4]/40 decoration-2 underline-offset-4 transition-colors hover:decoration-[#4682b4] ${focusRing}`}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12">
          <Link
            href="/Algorithms"
            className={`font-semibold underline decoration-2 underline-offset-4 decoration-[#4682b4] hover:decoration-[#ff5733] ${focusRing}`}
          >
            Browse them with pictures and search
          </Link>
        </p>
      </section>

      {/* What comes next, as a checklist */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
          What comes next
        </h2>
        <ul className="mt-10 max-w-2xl space-y-7">
          {TODO.map((t) => (
            <li key={t.title} className="flex items-start gap-4">
              <span
                className="relative mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border-2 bg-white"
                style={{ borderColor: INK }}
              >
                {t.done && (
                  <svg
                    viewBox="0 0 24 24"
                    className="absolute -top-1 left-0.5 h-8 w-8"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M4 13 L10 19 L21 4"
                      initial={reduce ? false : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
                    />
                  </svg>
                )}
              </span>
              <div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="mt-1 text-slate-700">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: INK }} className="text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-bold text-white">{PROJECT_NAME}</p>
            <p className="mt-2">Built by {TEAM.join(" and ")}</p>
          </div>
          <nav className="flex gap-7">
            <Link
              href="/Algorithms"
              className="underline underline-offset-4 hover:text-white"
            >
              Algorithms
            </Link>
            <Link
              href="/HowTo"
              className="underline underline-offset-4 hover:text-white"
            >
              How to use
            </Link>
          </nav>
          <p className="text-sm">
            © {new Date().getFullYear()} {PROJECT_NAME}
          </p>
        </div>
      </footer>
    </main>
  );
}