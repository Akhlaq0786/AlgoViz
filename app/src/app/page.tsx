"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { JetBrains_Mono, Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

/* ------------------------------------------------------------------ */
/*  Change these two lines to make the page yours                      */
/* ------------------------------------------------------------------ */
const PROJECT_NAME = "VisualizeX";
const TEAM = ["Eklakh"];

/* ------------------------------------------------------------------ */
/*  Live demo: tiny step-generators that feed the hero animation       */
/* ------------------------------------------------------------------ */
type Frame = {
  arr: number[];
  compare: number[];
  swap: number[];
  done: number[];
  cmp: number;
  swp: number;
};

function recorder(a: number[]) {
  const frames: Frame[] = [];
  const done: number[] = [];
  let cmp = 0;
  let swp = 0;
  return {
    compare(i: number, j: number) {
      cmp++;
      frames.push({ arr: [...a], compare: [i, j], swap: [], done: [...done], cmp, swp });
    },
    swap(i: number, j: number) {
      [a[i], a[j]] = [a[j], a[i]];
      swp++;
      frames.push({ arr: [...a], compare: [], swap: [i, j], done: [...done], cmp, swp });
    },
    mark(i: number) {
      done.push(i);
    },
    finish() {
      frames.push({
        arr: [...a],
        compare: [],
        swap: [],
        done: a.map((_, i) => i),
        cmp,
        swp,
      });
      return frames;
    },
  };
}

function bubbleSort(input: number[]): Frame[] {
  const a = [...input];
  const r = recorder(a);
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      r.compare(j, j + 1);
      if (a[j] > a[j + 1]) r.swap(j, j + 1);
    }
    r.mark(a.length - 1 - i);
  }
  return r.finish();
}

function insertionSort(input: number[]): Frame[] {
  const a = [...input];
  const r = recorder(a);
  r.mark(0);
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0) {
      r.compare(j - 1, j);
      if (a[j - 1] > a[j]) {
        r.swap(j - 1, j);
        j--;
      } else break;
    }
    r.mark(i);
  }
  return r.finish();
}

function selectionSort(input: number[]): Frame[] {
  const a = [...input];
  const r = recorder(a);
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      r.compare(min, j);
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) r.swap(i, min);
    r.mark(i);
  }
  return r.finish();
}

const ALGOS = [
  { name: "Bubble Sort", worst: "O(n²)", run: bubbleSort },
  { name: "Insertion Sort", worst: "O(n²)", run: insertionSort },
  { name: "Selection Sort", worst: "O(n²)", run: selectionSort },
];

// Seeded shuffle so server and browser render the same first frame
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(n: number, seed: number) {
  const rnd = mulberry32(seed);
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Same colour language as the real visualizer pages
const COLORS = {
  compare: "#ff5733",
  swap: "#ffcc00",
  done: "#4ade80",
  idle: "#4682b4",
};

const LEGEND = [
  { label: "Comparing", color: COLORS.compare },
  { label: "Swapping", color: COLORS.swap },
  { label: "In its final place", color: COLORS.done },
  { label: "Waiting", color: COLORS.idle },
];

function barColor(i: number, f: Frame) {
  if (f.swap.includes(i)) return COLORS.swap;
  if (f.compare.includes(i)) return COLORS.compare;
  if (f.done.includes(i)) return COLORS.done;
  return COLORS.idle;
}

const BARS = 18;
const TICK_MS = 55;
const HOLD_TICKS = 26;
type Bezier = [number, number, number, number];
const EASE: Bezier = [0.22, 1, 0.36, 1];

function LiveSorter() {
  const reduce = useReducedMotion();
  const [round, setRound] = useState(0);
  const [frame, setFrame] = useState(0);

  const algo = ALGOS[round % ALGOS.length];
  const frames = useMemo(
    () => algo.run(shuffled(BARS, round + 3)),
    [algo, round]
  );

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setFrame((f) => f + 1), TICK_MS);
    return () => clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    if (frame >= frames.length + HOLD_TICKS) {
      setRound((r) => r + 1);
      setFrame(0);
    }
  }, [frame, frames.length]);

  const current = reduce
    ? frames[frames.length - 1]
    : frames[Math.min(frame, frames.length - 1)];

  return (
    <div
      role="img"
      aria-label={`Live demo of ${algo.name} sorting ${BARS} bars`}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-lg font-semibold text-white">{algo.name}</p>
        <p className={`${mono.className} text-sm text-zinc-400`}>
          worst case {algo.worst}
        </p>
      </div>

      <div
        className="mt-6 flex h-56 items-end gap-1 sm:h-72 sm:gap-1.5"
        aria-hidden="true"
      >
        {current.arr.map((v, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-[3px] transition-[height,background-color] duration-75 ease-out"
            style={{
              height: `${6 + (v / BARS) * 94}%`,
              backgroundColor: barColor(i, current),
              transformOrigin: "bottom",
            }}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.5 + i * 0.03, duration: 0.6, ease: EASE }}
          />
        ))}
      </div>

      <div
        className={`${mono.className} mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-zinc-400`}
      >
        <span>
          comparisons{" "}
          <span className="ml-1 tabular-nums text-white">{current.cmp}</span>
        </span>
        <span>
          swaps{" "}
          <span className="ml-1 tabular-nums text-white">{current.swp}</span>
        </span>
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-sm text-zinc-300">
        {LEGEND.map((l) => (
          <li key={l.label} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-[3px]"
              style={{ backgroundColor: l.color }}
            />
            {l.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page content                                                       */
/* ------------------------------------------------------------------ */
const FEATURES = [
  {
    title: "Run it at your own speed",
    text: "Start, pause and reset any algorithm, and change the animation speed while it runs.",
  },
  {
    title: "Use your own numbers",
    text: "Generate a random array, or type in your own values and choose the array length.",
  },
  {
    title: "Follow the step log",
    text: "A running log says what the algorithm is doing, next to a plain description of how it works and its complexity.",
  },
  {
    title: "Read the code",
    text: "Every algorithm comes with code in Python, Java, C, C++, C# and JavaScript.",
  },
];

const ALGORITHMS = [
  { key: "bubbleSort", name: "Bubble Sort", worst: "O(n²)" },
  { key: "selectionSort", name: "Selection Sort", worst: "O(n²)" },
  { key: "insertionSort", name: "Insertion Sort", worst: "O(n²)" },
  { key: "gnomeSort", name: "Gnome Sort", worst: "O(n²)" },
  { key: "oddEvenSort", name: "Odd-Even Sort", worst: "O(n²)" },
  { key: "combSort", name: "Comb Sort", worst: "O(n²)" },
  { key: "shellSort", name: "Shell Sort", worst: "O(n²)" },
  { key: "cycleSort", name: "Cycle Sort", worst: "O(n²)" },
  { key: "pancakeSort", name: "Pancake Sort", worst: "O(n²)" },
  { key: "quickSort", name: "Quick Sort", worst: "O(n²)" },
  { key: "bucketSort", name: "Bucket Sort", worst: "O(n²)" },
  { key: "mergeSortTopDown", name: "Merge Sort (Top-Down)", worst: "O(n log n)" },
  { key: "mergeSortBottomUp", name: "Merge Sort (Bottom-Up)", worst: "O(n log n)" },
  { key: "heapSort", name: "Heap Sort", worst: "O(n log n)" },
  { key: "timSort", name: "Tim Sort", worst: "O(n log n)" },
  { key: "introspectiveSort", name: "Introspective Sort", worst: "O(n log n)" },
  { key: "radixSort", name: "Radix Sort", worst: "O(d·(n+k))" },
  { key: "bogoSort", name: "Bogo Sort", worst: "unbounded" },
];

// Tiny bar glyph that re-sorts itself when its row is hovered or focused
const GLYPH = [
  "h-[60%] group-hover:h-[20%] group-focus-visible:h-[20%]",
  "h-[100%] group-hover:h-[40%] group-focus-visible:h-[40%]",
  "h-[40%] group-hover:h-[60%] group-focus-visible:h-[60%]",
  "h-[80%] group-hover:h-[80%] group-focus-visible:h-[80%]",
  "h-[20%] group-hover:h-[100%] group-focus-visible:h-[100%]",
];

const PHASES = [
  {
    title: "Algorithm visualizer",
    text: "Watch 18 sorting algorithms run step by step.",
    status: "Live now",
    live: true,
  },
  {
    title: "Online IDE",
    text: "Write and run code in the browser, with no sign-up.",
    status: "Next",
    live: false,
  },
  {
    title: "AI tutor",
    text: "Ask questions about the step you are looking at.",
    status: "After that",
    live: false,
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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <main className={`${sora.className} relative overflow-x-hidden text-zinc-300`}>
      {/* Faint graph-paper grid behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 70% 30%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 70% 30%, black, transparent 75%)",
        }}
      />

      {/* Hero */}
      <section className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.05fr]">
        <motion.div
          variants={stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.h1
            variants={rise}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            See every comparison and swap as it happens.
          </motion.h1>
          <motion.p
            variants={rise}
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-zinc-400"
          >
            Pick one of 18 sorting algorithms, run it on your own numbers, and
            watch each step play out with the code right beside it.
          </motion.p>
          <motion.div variants={rise} className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/Algorithms"
              className={`rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-zinc-200 ${focusRing}`}
            >
              Open the visualizer
            </Link>
            <Link
              href="/HowTo"
              className={`rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
            >
              How it works
            </Link>
          </motion.div>
        </motion.div>

        <LiveSorter />
      </section>

      {/* What you get */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <h2 className="self-start text-3xl font-bold leading-tight text-white sm:text-4xl md:sticky md:top-28">
            What every algorithm page gives you
          </h2>
          <ul>
            {FEATURES.map((f) => (
              <li key={f.title} className="border-t border-white/10 py-7">
                <h3 className="text-xl font-semibold text-white">{f.title}</h3>
                <p className="mt-2 max-w-[34rem] leading-relaxed text-zinc-400">
                  {f.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Algorithm index */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          All 18 algorithms
        </h2>
        <p className="mt-3 max-w-[34rem] text-zinc-400">
          Worst-case running time is shown for each one. Choose any to watch it
          run.
        </p>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {ALGORITHMS.map((a) => (
            <li key={a.key}>
              <Link
                href={`/visualizer/${a.key}`}
                className={`group flex items-center gap-4 border-t border-white/10 px-2 py-4 transition-colors hover:bg-white/[0.04] ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-7 items-end gap-[2px]"
                >
                  {GLYPH.map((cls, i) => (
                    <span
                      key={i}
                      className={`w-full rounded-t-[1px] bg-[#4682b4] transition-[height] duration-300 group-hover:bg-[#4ade80] group-focus-visible:bg-[#4ade80] ${cls}`}
                    />
                  ))}
                </span>
                <span className="flex-1 font-medium text-white">{a.name}</span>
                <span className={`${mono.className} text-sm text-zinc-400`}>
                  {a.worst}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Roadmap */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Where {PROJECT_NAME} is going
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {PHASES.map((p, i) => (
            <li key={p.title} className="relative md:pt-8">
              {/* connecting line on desktop */}
              {i < PHASES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-4 right-[-2rem] top-[0.4rem] hidden h-px bg-white/15 md:block"
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 hidden h-3 w-3 rounded-full md:block ${p.live
                    ? "bg-[#4ade80] shadow-[0_0_0_4px_rgba(74,222,128,0.2)]"
                    : "border border-white/40 bg-black"
                  }`}
              />
              <p
                className={`${mono.className} text-sm ${p.live ? "text-[#4ade80]" : "text-zinc-500"
                  }`}
              >
                Phase {i + 1}: {p.status}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {p.title}
              </h3>
              <p className="mt-2 max-w-xs leading-relaxed text-zinc-400">
                {p.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-12 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-5xl">
          Pick an algorithm and press play.
        </h2>
        <Link
          href="/Algorithms"
          className={`mt-8 inline-block rounded-lg bg-white px-8 py-3.5 text-lg font-semibold text-black transition-colors hover:bg-zinc-200 ${focusRing}`}
        >
          Open the visualizer
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold text-white">{PROJECT_NAME}</p>
            <p className="mt-1">Built by {TEAM.join(" and ")}</p>
          </div>
          <nav className="flex gap-6">
            <Link href="/Algorithms" className={`hover:text-white ${focusRing}`}>
              Algorithms
            </Link>
            <Link href="/HowTo" className={`hover:text-white ${focusRing}`}>
              How to use
            </Link>
          </nav>
          <p>© {new Date().getFullYear()} {PROJECT_NAME}</p>
        </div>
      </footer>
    </main>
  );
}