"use client";

// /v2 only: the independent project as a scroll-through. The left column stays pinned and always
// says which work is showing and what the current slide means; the right column is only the visual.
// Everything is driven by the page's own scroll (CSS sticky), so the wheel is never trapped.
import { useEffect, useRef, useState } from "react";
import { Bot, PackageCheck, ReceiptText, Server } from "lucide-react";
import { work as notes } from "../v2-scratch/content";
import { StoryCard, StoryVisual } from "./workStories";
import { infraStep } from "./infraStory";

const works = [
  { name: "AI customer agent", metric: "3–9 s", headline: "Replies in 3–9 seconds, down from 29" },
  { name: "Agentic finance", metric: "6,092", headline: "6,092 tax invoices a month, zero mismatches" },
  { name: "Infrastructure", metric: "Multi-sites", headline: "Production Kubernetes, on-premise, highly available across sites" },
  { name: "Order automation", metric: "96%", headline: "96% of orders shipped untouched, up from 64%" },
];

const icons = [Bot, ReceiptText, Server, PackageCheck]; // one per work, same order

// How one story panel spends its scroll (p runs 0 to 1 through the panel):
// the visual's three acts use the first 70%, then the card's number runs to 97%.
const STORY = 0.7;
const actAt = (p: number) => (p / STORY < 0.3 ? 0 : p / STORY < 0.68 ? 1 : 2);
const landedAt = (p: number) => p / STORY >= 0.86; // the wireframe has landed on the card
const runAt = (p: number) => Math.min(1, Math.max(0, (p - 0.72) / 0.25)); // 0 to 1: how far the card's number has run

// The words for the work on screen: headline, the three slide names, and the current slide's note.
function Info({ index, act }: { index: number; act: number }) {
  const detail = notes[index].detail;
  return (
    <>
      <p className="text-lg leading-snug text-neutral-100 md:text-xl">{works[index].headline}</p>
      <ol className="mt-4 flex gap-4 text-[13px] md:mt-5 md:gap-5 md:text-sm">
            {detail.map(([k], i) => (
              <li key={k} aria-current={i === act} className={`whitespace-nowrap transition-colors duration-300 ${i === act ? "text-white" : "text-neutral-500"}`}>
                {k}
              </li>
            ))}
          </ol>
          <div className="relative mt-3 min-h-[9.5rem] text-[15px] md:min-h-[8rem] md:text-base">
            {detail.map(([k, v], i) => (
              <p key={k} aria-hidden={i !== act} className={`absolute inset-0 text-neutral-200 transition-opacity duration-500 ${i === act ? "opacity-100" : "opacity-0"}`}>
                {v}
              </p>
            ))}
          </div>
    </>
  );
}

// A work told as slides. The panel is four screens tall; its visual sticks while you scroll through it.
function StoryPanel({ index, setRef, onAct }: { index: number; setRef: (el: HTMLElement | null) => void; onAct: (index: number, act: number) => void }) {
  const box = useRef<HTMLElement | null>(null);
  const [act, setAct] = useState(0);
  const [landed, setLanded] = useState(false);
  const [run, setRun] = useState(0);

  // how far the page has scrolled through this panel, 0 to 1
  const progress = useRef(() => {
    const el = box.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
  }).current;
  const storyP = useRef(() => (index >= 2 ? progress() : Math.min(1, progress() / STORY))).current;
  const runK = useRef(() => runAt(progress())).current;

  const steps = index >= 2; // infrastructure and orders are three plain scroll steps, with no card at the end
  useEffect(() => {
    const onScroll = () => {
      const p = progress();
      const now = steps ? infraStep(p) : actAt(p);
      setAct(now);
      onAct(index, now);
      // the finance story spends the first 62% of its run flying the camera into the laptop;
      // its card lands after that, and the card's own number runs over what is left
      const late = index === 1;
      setLanded(late ? runAt(p) >= 0.62 : landedAt(p));
      setRun(Math.round((late ? Math.max(0, (runAt(p) - 0.62) / 0.38) : runAt(p)) * 100) / 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [progress, onAct, index, steps]);

  return (
    <article
      id={`work-${index}`}
      ref={(el) => {
        box.current = el;
        setRef(el);
      }}
      className={steps ? "h-[300vh]" : "h-[400vh]"}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-4 py-14 md:gap-5 md:py-20">
        <div className="relative min-h-0 flex-1">
          <StoryVisual index={index} getP={storyP} getK={runK} />
          {/* the last slide: the wireframe collapses onto one small part of this card, then the card appears.
              It is laid out from the start (just transparent) so the canvas can measure where to aim. */}
          <div
            aria-hidden={!landed}
            // finance and infrastructure: the card is part of the scene for the whole story; the canvas places and shows it
            className={`absolute inset-0 flex items-center justify-center ${
              index >= 1 ? "pointer-events-none" : `transition-opacity duration-500 ${landed ? "opacity-100" : "pointer-events-none opacity-0"}`
            }`}
          >
            <StoryCard index={index} k={run} />
          </div>
        </div>
        {/* on a phone there is no left column, so the words sit under the visual */}
        <div className="md:hidden">
          {/* the left column's heading is hidden on a phone, so each panel names its own work */}
          <h3 className="mb-2 flex items-baseline justify-between gap-3 text-2xl font-bold text-white">
            <span>{works[index].name}</span>
            <span className="shrink-0 text-base font-normal tabular-nums text-neutral-400">{works[index].metric}</span>
          </h3>
          <Info index={index} act={act} />
        </div>
      </div>
    </article>
  );
}

export function SelectedWorkSection() {
  const [active, setActive] = useState(0);
  const [acts, setActs] = useState([0, 0, 0, 0]); // which slide each work is on
  const onAct = useRef((i: number, a: number) => setActs((prev) => (prev[i] === a ? prev : prev.map((v, n) => (n === i ? a : v))))).current;
  const panels = useRef<(HTMLElement | null)[]>([]);

  // the work nearest the middle of the screen is the active one
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(panels.current.indexOf(e.target as HTMLElement));
        }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    panels.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div id="Work" className="max-w-7xl -mx-4 md:mx-auto py-10 px-0 md:px-8 lg:px-10 md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16">
      <div className="md:sticky md:top-20 md:self-start">
        <p className="text-sm text-neutral-400">
          Selected work · an independent project: the e-commerce operations
          platform I designed, built and operate.
        </p>
        {/* the heading is the work on screen, so you always know what is showing */}
        <h2 className="mt-4 hidden md:flex items-baseline justify-between gap-4 text-2xl font-bold md:font-normal md:text-4xl text-black dark:text-white">
          <span>{works[active].name}</span>
          <span className="hidden md:inline shrink-0 whitespace-nowrap tabular-nums text-neutral-400">{works[active].metric}</span>
        </h2>
        <div className="hidden md:block mt-4">
          <Info index={active} act={acts[active]} />
        </div>
        <ol className="hidden md:grid mt-8 grid-cols-2 gap-2 border-t border-neutral-800 pt-4 text-sm">
          {works.map((w, i) => {
            const Icon = icons[i];
            return (
              <li key={w.name}>
                <a
                  href={`#work-${i}`}
                  aria-current={i === active}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
                    i === active ? "border-neutral-600 bg-neutral-900 text-white" : "border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                  }`}
                >
                  <Icon aria-hidden size={16} strokeWidth={1.5} className={`shrink-0 transition-colors duration-300 ${i === active ? "text-blue-500" : ""}`} />
                  {w.name}
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div>
        {works.map((w, i) => (
          <StoryPanel
            key={w.name}
            index={i}
            onAct={onAct}
            setRef={(el) => {
              panels.current[i] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}
