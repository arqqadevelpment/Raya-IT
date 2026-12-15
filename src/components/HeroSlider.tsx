"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "./ui";
import HeroVideo from "./HeroVideo";
import { heroSlides } from "@/content/home";

const INTERVAL = 7000;

// Home hero: a video slide followed by two image slides. Auto-advances, pauses on hover or focus,
// and stays still for visitors who prefer reduced motion.
export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  const dark = heroSlides[index].tone === "dark";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Raya IT highlights"
      className="relative isolate min-h-svh overflow-hidden bg-deep pt-[9.5rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {heroSlides.map((s, i) => {
        const active = i === index;
        const isDark = s.tone === "dark";
        return (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            inert={!active}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isDark ? "" : "bg-white"
            } ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {s.video ? (
              <HeroVideo />
            ) : (
              <>
                <Image
                  src={s.image!}
                  alt=""
                  fill
                  unoptimized
                  priority={i === 1}
                  sizes="100vw"
                  className="select-none object-cover object-[78%_center]"
                />
                {/* Keeps the copy readable where the artwork reaches under it on narrow screens. */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30 lg:from-white/0 lg:via-transparent lg:to-transparent" />
                {/* Light blue wash from the header down, so the copy sits on a soft gradient, not flat white. */}
                <div className="absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-[#7db8f2] via-[#b9d9f8]/70 to-transparent [mask-image:linear-gradient(to_right,black_35%,transparent_62%)]" />
                {/* Melts the artwork's lower edge into the white section below. */}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent via-white/80 to-white" />
              </>
            )}

            <Container
              className={`relative flex h-full flex-col justify-center pb-24 pt-[9.5rem] ${
                isDark ? "items-center text-center text-white" : "items-start text-left"
              }`}
            >
              <div
                className={`max-w-3xl transition-all duration-700 ease-out ${
                  active ? "translate-y-0 opacity-100 delay-200" : "translate-y-4 opacity-0"
                } ${isDark ? "" : "lg:max-w-[34rem]"}`}
              >
                {s.eyebrow && (
                  <p
                    className={`mb-5 text-sm font-semibold uppercase tracking-[0.2em] ${
                      isDark ? "text-white/75" : "text-electric"
                    }`}
                  >
                    {s.eyebrow}
                  </p>
                )}
                {(() => {
                  const H = i === 0 ? "h1" : "h2";
                  const [before, after] = s.headline.split(s.accent);
                  return (
                    <H
                      className={`font-bold leading-[1.08] tracking-tight ${
                        isDark
                          ? "whitespace-nowrap text-[clamp(1.6rem,6vw,4.5rem)]"
                          : "whitespace-pre-line text-[clamp(1.9rem,3.1vw,3.2rem)] text-navy"
                      }`}
                    >
                      {before}
                      <span className={isDark ? "" : "text-electric"}>{s.accent}</span>
                      {after}
                    </H>
                  );
                })()}
                <p
                  className={`mt-7 text-lg leading-relaxed ${
                    isDark ? "mx-auto max-w-2xl text-white/75" : "max-w-xl text-ink/70 lg:max-w-[28rem]"
                  }`}
                >
                  {s.text}
                </p>
              </div>
            </Container>
          </div>
        );
      })}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-8 z-10">
        <Container className="flex items-center justify-between">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {heroSlides.map((s, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-9" : "w-2.5"
                } ${
                  dark
                    ? i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"
                    : i === index ? "bg-navy" : "bg-navy/30 hover:bg-navy/60"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {[
              { label: "Previous slide", Icon: ChevronLeft, to: index - 1 },
              { label: "Next slide", Icon: ChevronRight, to: index + 1 },
            ].map(({ label, Icon, to }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => go(to)}
                className={`grid h-11 w-11 place-items-center rounded-full border backdrop-blur transition-colors ${
                  dark
                    ? "border-white/40 text-white hover:bg-white/15"
                    : "border-navy/25 bg-white/50 text-navy hover:bg-white/80"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
