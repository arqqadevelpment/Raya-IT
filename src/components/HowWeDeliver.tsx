"use client";

// "How we deliver": a full-height carousel, one step at a time (Strategy / Build / Secure / Run).
// Structure and motion follow the Trust Signals slider on arqqa.net: eyebrow, a big
// headline, a short line, a small gradient rule, previous / next buttons, progress dots (the active
// one fills while the slide autoplays), crossfading backgrounds with a slow zoom, and text that
// rises in on every change. Hover or focus pauses autoplay.

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "./ui";
import { deliver } from "@/content/home";

const SLIDE_MS = 6500;

// One soft light pool per step; it crossfades and zooms slowly behind the text.
const glows = [
  "radial-gradient(60% 70% at 78% 40%, rgba(137,193,240,0.38), transparent 70%)",
  "radial-gradient(60% 70% at 70% 62%, rgba(1,101,232,0.55), transparent 70%)",
  "radial-gradient(65% 70% at 82% 35%, rgba(0,23,128,0.6), transparent 70%)",
  "radial-gradient(60% 70% at 72% 55%, rgba(137,193,240,0.3), transparent 70%)",
];

export default function HowWeDeliver() {
  const { steps } = deliver;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = steps.length;
  const go = (k: number) => setI((k + n) % n);
  const step = steps[i];

  return (
    <section
      id="how-we-deliver"
      aria-label={deliver.headline}
      className="relative -mt-px overflow-hidden bg-gradient-to-b from-[#2b66bd] to-[#2460c0] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* crossfading backgrounds (1.1s) with a slow zoom on the active one. They fade out at the top
          and bottom edge so the section blends into the gradient of its neighbours (no seam). The mask
          stops are eased on purpose: a straight ramp shows a band where it starts.
          Per-step photos will replace these soft light pools. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.04)_9%,rgba(0,0,0,0.16)_18%,rgba(0,0,0,0.48)_29%,rgba(0,0,0,0.84)_39%,black_48%,black_54%,rgba(0,0,0,0.84)_63%,rgba(0,0,0,0.48)_73%,rgba(0,0,0,0.16)_84%,rgba(0,0,0,0.04)_92%,transparent_100%)]"
      >
      {steps.map((st, k) => {
        const on = k === i;
        const image = "image" in st ? (st.image as string) : null;
        return (
          <div
            key={st.title}
            className="absolute inset-0 transition-opacity duration-[1100ms]"
            style={{ opacity: on ? 1 : 0 }}
          >
            <div
              key={on ? `on-${i}` : `off-${k}`}
              className="deliver-anim absolute inset-0"
              style={{
                background: image ? undefined : glows[k % glows.length],
                animation: on ? `deliver-kenburns ${SLIDE_MS + 1500}ms ease-out both` : "none",
              }}
            >
              {image && (
                <>
                  <Image
                    src={image}
                    alt=""
                    fill
                    unoptimized
                    sizes="100vw"
                    className="select-none object-cover object-center"
                  />
                  {/* keeps the text on the left readable over the light glass shapes */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1650cc]/70 via-[#1650cc]/25 to-transparent" />
                </>
              )}
            </div>
          </div>
        );
      })}
      </div>

      <Container className="relative flex min-h-[38rem] items-center py-24 sm:min-h-[44rem] lg:h-[88svh]">
        <div className="max-w-xl" role="region" aria-roledescription="carousel" aria-label={deliver.eyebrow}>
          {/* the slide: re-keyed so the entrance animation replays on every change */}
          <div key={i} aria-live="polite">
            <p
              className="deliver-anim text-base font-light uppercase tracking-[0.3em] text-white/75"
              style={{ animation: "deliver-in 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s both" }}
            >
              {deliver.eyebrow}
            </p>
            <h2
              className="deliver-anim mt-5 text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.08] tracking-tight"
              style={{ animation: "deliver-in 0.8s cubic-bezier(0.22,1,0.36,1) 0.22s both" }}
            >
              {step.title}
            </h2>
            <p
              className="deliver-anim mt-6 text-base font-light leading-[1.7] text-white/80 sm:text-lg"
              style={{ animation: "deliver-in 0.8s cubic-bezier(0.22,1,0.36,1) 0.36s both" }}
            >
              {step.text}
            </p>
            <span
              aria-hidden="true"
              className="deliver-anim mt-8 block h-0.5 w-14 rounded-full bg-gradient-to-r from-sky to-white"
              style={{ animation: "deliver-in 0.8s cubic-bezier(0.22,1,0.36,1) 0.48s both" }}
            />
          </div>

          {/* controls */}
          <div className="mt-10 flex items-center gap-5">
            <button
              type="button"
              aria-label="Previous step"
              onClick={() => go(i - 1)}
              className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white/85 backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2.5">
              {steps.map((s, k) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Go to ${s.title}`}
                  aria-current={k === i}
                  onClick={() => go(k)}
                  className={`relative h-1.5 overflow-hidden rounded-full bg-white/25 transition-[width] duration-500 ${
                    k === i ? "w-14" : "w-1.5"
                  }`}
                >
                  {k === i && (
                    <span
                      key={`p-${i}`}
                      className="deliver-progress absolute inset-y-0 left-0 block rounded-full bg-white"
                      style={{
                        animation: `deliver-progress ${SLIDE_MS}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      onAnimationEnd={(e) => {
                        if (e.target === e.currentTarget && e.animationName === "deliver-progress") go(i + 1);
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next step"
              onClick={() => go(i + 1)}
              className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white/85 backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
