"use client";

// Services as an orbit: a looping video in the centre, a dashed ring around it and one
// numbered node per service on the ring. Hover / focus / tap a node to read that service below.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Item = { title: string; description: string; href: string };

/**
 * Looping video of the glass shape. The clip has its own flat blue background (MP4 has no
 * transparency), so a soft circular mask fades that away into the section gradient.
 */
function CentreVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  // Keep it still for people who ask for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      className="pointer-events-none absolute inset-0 h-full w-full object-cover [mask-image:radial-gradient(circle_closest-side,black_55%,rgba(0,0,0,0.6)_70%,transparent_92%)]"
    >
      <source src="/videos/services-shape-loop.mp4" type="video/mp4" />
    </video>
  );
}

export default function ServicesOrbit({ items, cta }: { items: Item[]; cta: string }) {
  const [active, setActive] = useState<number | null>(null);
  const n = items.length;

  // Dark glass card (whole card is the link).
  const card = (item: Item, i: number) => (
    <Link
      href={item.href}
      className="block w-72 rounded-2xl border border-white/10 bg-gradient-to-br from-navy/90 via-deep to-deep p-6 text-left shadow-[0_24px_60px_-18px_rgba(0,10,61,0.7)] backdrop-blur-md sm:w-80"
    >
      <p className="bg-gradient-to-r from-electric to-sky bg-clip-text text-sm font-semibold tracking-[0.2em] text-transparent">
        {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
      </p>
      <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-white">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{item.description}</p>
      <span className="sr-only">{cta}</span>
    </Link>
  );

  return (
    <div
      className="relative mx-auto aspect-square w-[min(92%,28rem)] sm:w-[min(100%,28rem)]"
      onMouseLeave={() => setActive(null)}
    >
      {/* dashed ring */}
      <div className="pointer-events-none absolute inset-[6%] rounded-full border border-dashed border-white/55" />
      {/* centre video */}
      <div className="absolute inset-[8%]">
        <CentreVideo />
      </div>

      {items.map((item, i) => {
        const angle = (-90 + (360 / n) * i) * (Math.PI / 180);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const isActive = i === active;
        const labelPos =
          cos > 0.3
            ? "left-full ml-4 text-left"
            : cos < -0.3
              ? "right-full mr-4 text-right"
              : sin < 0
                ? "bottom-full mb-4 left-1/2 -translate-x-1/2 text-center"
                : "top-full mt-4 left-1/2 -translate-x-1/2 text-center";
        // Hover card sits just outside the node; its padding (not a margin) keeps the hover unbroken.
        const cardPos =
          cos > 0.3
            ? "left-full top-1/2 -translate-y-1/2 pl-4"
            : cos < -0.3
              ? "right-full top-1/2 -translate-y-1/2 pr-4"
              : "left-full top-1/2 -translate-y-1/2 pl-4"; // top / bottom nodes: card sits beside the number
        return (
          <div
            key={item.title}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${isActive ? "z-30" : "z-10"}`}
            style={{ left: `${50 + 44 * cos}%`, top: `${50 + 44 * sin}%` }}
            onMouseEnter={() => setActive(i)}
          >
            <button
              type="button"
              aria-label={`${String(i + 1).padStart(2, "0")} ${item.title}`}
              aria-expanded={isActive}
              onFocus={() => setActive(i)}
              onClick={() => setActive(isActive ? null : i)}
              className={`relative grid h-11 w-11 place-items-center rounded-full border text-sm font-semibold transition-all duration-300 sm:h-12 sm:w-12 sm:text-base ${
                isActive
                  ? "scale-110 border-sky bg-deep text-white shadow-[0_0_26px_-2px_rgba(1,101,232,0.85)]"
                  : "border-navy/15 bg-white text-navy shadow-[0_4px_16px_-6px_rgba(0,23,128,0.25)] hover:border-electric/50"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute hidden w-44 text-sm font-semibold leading-snug transition-colors duration-300 lg:block xl:w-52 xl:text-base ${labelPos} ${
                isActive ? "text-white opacity-0" : "text-white/85"
              }`}
            >
              {item.title}
            </span>
            {/* Large screens: card appears beside the hovered node */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  key="card"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute z-40 hidden lg:block ${cardPos}`}
                >
                  {card(item, i)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* Small screens: card appears centred over the video */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            key={`m-${active}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 lg:hidden"
          >
            {card(items[active], active)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
