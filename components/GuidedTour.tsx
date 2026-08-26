"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type Placement = "center" | "top" | "bottom" | "left" | "right";

type Step = {
  selector: string | null;
  title: string;
  body: string;
  placement: Placement;
};

const STORAGE_KEY = "contoso.tour.seen.v1";

const STEPS: Step[] = [
  {
    selector: null,
    title: "Welcome to the agent console",
    body: "This is the workspace a Contoso Insurance support agent uses to handle live customer conversations. Take a quick tour while your Codespace finishes building — it takes about a minute.",
    placement: "center",
  },
  {
    selector: '[data-tour="queue"]',
    title: "The active queue",
    body: "Every customer waiting for a human agent shows up here. Click any conversation to open it — the whole workspace re-centers on that customer.",
    placement: "right",
  },
  {
    selector: '[data-tour="thread"]',
    title: "The conversation",
    body: "The live thread with the selected customer. The agent reads the full back-and-forth here to understand what the customer needs.",
    placement: "left",
  },
  {
    selector: '[data-tour="composer"]',
    title: "The reply box",
    body: "The agent types and sends replies here. Go ahead and send one — the customer will write back. (In this starter the customer's replies are scripted; there's no model behind them.)",
    placement: "top",
  },
  {
    selector: '[data-tour="context"]',
    title: "Customer context",
    body: "Account details and the customer's full case history. This is everything the agent has on hand to resolve the issue — no more, no less.",
    placement: "left",
  },
  {
    selector: null,
    title: "You're all set",
    body: "That's the console. Explore freely — click through the queue, read a case, send a reply. When your Codespace finishes building, you'll pick things up from here.",
    placement: "center",
  },
];

const CARD_WIDTH = 340;
const GAP = 14;
const MARGIN = 12;

export default function GuidedTour() {
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [cardPos, setCardPos] = useState<{ top: number; left: number } | null>(
    null
  );
  const cardRef = useRef<HTMLDivElement>(null);

  const step = STEPS[index];

  const start = useCallback(() => {
    setIndex(0);
    setActive(true);
  }, []);

  const finish = useCallback(() => {
    setActive(false);
    setRect(null);
    setCardPos(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  // Auto-launch on first visit; always relaunchable via the "Take a tour" button.
  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (!seen) {
      const t = setTimeout(start, 450);
      return () => clearTimeout(t);
    }
  }, [start]);

  useEffect(() => {
    const handler = () => start();
    window.addEventListener("contoso:start-tour", handler);
    return () => window.removeEventListener("contoso:start-tour", handler);
  }, [start]);

  // Measure the current target element.
  const measure = useCallback(() => {
    if (!active) return;
    if (!step.selector) {
      setRect(null);
      return;
    }
    const el = document.querySelector(step.selector);
    if (el) {
      setRect(el.getBoundingClientRect());
    } else {
      setRect(null);
    }
  }, [active, step]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    if (!active) return;
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize, true);
    };
  }, [active, measure]);

  // Position the tooltip card relative to the target (or center it).
  useLayoutEffect(() => {
    if (!active) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardH = cardRef.current?.offsetHeight ?? 200;

    if (!rect || step.placement === "center") {
      setCardPos({
        top: Math.round(vh / 2 - cardH / 2),
        left: Math.round(vw / 2 - CARD_WIDTH / 2),
      });
      return;
    }

    let top = 0;
    let left = 0;
    switch (step.placement) {
      case "right":
        left = rect.right + GAP;
        top = rect.top + rect.height / 2 - cardH / 2;
        break;
      case "left":
        left = rect.left - GAP - CARD_WIDTH;
        top = rect.top + rect.height / 2 - cardH / 2;
        break;
      case "top":
        left = rect.left + rect.width / 2 - CARD_WIDTH / 2;
        top = rect.top - GAP - cardH;
        break;
      case "bottom":
      default:
        left = rect.left + rect.width / 2 - CARD_WIDTH / 2;
        top = rect.bottom + GAP;
        break;
    }

    left = Math.max(MARGIN, Math.min(left, vw - CARD_WIDTH - MARGIN));
    top = Math.max(MARGIN, Math.min(top, vh - cardH - MARGIN));
    setCardPos({ top: Math.round(top), left: Math.round(left) });
  }, [active, rect, step, index]);

  // Keyboard navigation.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
      else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        setIndex((i) => (i < STEPS.length - 1 ? i + 1 : i));
      } else if (e.key === "ArrowLeft") {
        setIndex((i) => (i > 0 ? i - 1 : i));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, finish]);

  if (!active) return null;

  const isLast = index === STEPS.length - 1;
  const spotlightPadding = 6;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Full-screen catcher: blocks interaction with the app during the tour. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundColor:
            rect && step.selector ? "transparent" : "rgba(15, 23, 42, 0.6)",
        }}
      />

      {/* Spotlight ring + dimming for the anchored target (visual only). */}
      {rect && step.selector && (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-xl ring-2 ring-brand transition-all duration-200"
          style={{
            top: rect.top - spotlightPadding,
            left: rect.left - spotlightPadding,
            width: rect.width + spotlightPadding * 2,
            height: rect.height + spotlightPadding * 2,
            boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.6)",
          }}
        />
      )}

      {/* Tooltip card */}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={step.title}
        className="pointer-events-auto absolute rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-slate-900/10"
        style={{
          width: CARD_WIDTH,
          top: cardPos?.top ?? -9999,
          left: cardPos?.left ?? -9999,
        }}
      >
        <div className="mb-1.5 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
            {index + 1}
          </span>
          <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
        </div>
        <p className="text-[13px] leading-relaxed text-slate-600">{step.body}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {STEPS.map((_, i) => (
              <span
                key={i}
                className={
                  "h-1.5 rounded-full transition-all " +
                  (i === index ? "w-4 bg-brand" : "w-1.5 bg-slate-300")
                }
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {index > 0 && (
              <button
                onClick={() => setIndex((i) => i - 1)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-800"
              >
                Back
              </button>
            )}
            {isLast ? (
              <button
                onClick={finish}
                className="rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Get started
              </button>
            ) : (
              <button
                onClick={() => setIndex((i) => i + 1)}
                className="rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Next
              </button>
            )}
          </div>
        </div>

        {!isLast && (
          <button
            onClick={finish}
            className="absolute right-3 top-3 text-[11px] font-medium text-slate-400 transition-colors hover:text-slate-600"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
}
