"use client";

// Services as an orbit: an animated network globe in the centre, a dashed ring around it and one
// numbered node per service on the ring. Hover / focus / tap a node to read that service below.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Item = { title: string; description: string; href: string };

/**
 * Animated network globe: nodes spread over a sphere, joined to their nearest neighbours, slowly
 * rotating, with small data packets travelling along the links and hubs that pulse as they receive
 * them (a "sync" feel). White on a transparent canvas so it sits on the blue section background.
 */
export function DotSphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COUNT = 110;
    const LINKS = 3; // nearest neighbours per node
    const PACKETS = 16;
    let W = 0;
    let H = 0;
    let t = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    // Fibonacci sphere: evenly spread unit vectors
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (2 * (i + 0.5)) / COUNT;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }

    // links: each node to its nearest neighbours (deduplicated)
    const seen = new Set<string>();
    const edges: [number, number][] = [];
    for (let i = 0; i < COUNT; i++) {
      const d = pts
        .map((q, j) => ({ j, d: (q[0] - pts[i][0]) ** 2 + (q[1] - pts[i][1]) ** 2 + (q[2] - pts[i][2]) ** 2 }))
        .filter((x) => x.j !== i)
        .sort((m, n) => m.d - n.d)
        .slice(0, LINKS);
      for (const { j } of d) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        edges.push([i, j]);
      }
    }
    const hub = (i: number) => i % 9 === 0;

    // data packets travelling along random links
    const packets = Array.from({ length: PACKETS }, () => ({
      e: Math.floor(Math.random() * edges.length),
      p: Math.random(),
      v: 0.25 + Math.random() * 0.35,
      rev: Math.random() > 0.5,
    }));
    const pulse = new Float32Array(COUNT); // glow that decays after a packet lands on a node

    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const pz = new Float32Array(COUNT);

    // Organic "breathing" of the surface (same flowing field the old dot sphere used): the globe
    // swells and folds slowly instead of staying a rigid ball.
    const morph = 0.24;
    const field = (x: number, y: number, z: number, tt: number) => {
      const a = Math.sin(2.1 * x + 1.3 * y + tt * 0.9) * Math.cos(1.7 * y - 1.9 * z + tt * 0.7);
      const b = Math.sin(3.2 * z + 2.4 * x - tt * 1.1 + a) * 0.6;
      const ridge = Math.abs(Math.sin(2.6 * y + 1.8 * z + tt * 0.6 + 1.5 * a)) * 0.5;
      return a + b + ridge - 0.25;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      W = cv.width = Math.max(1, Math.round(r.width * dpr));
      H = cv.height = Math.max(1, Math.round(r.height * dpr));
    };

    const step = (dt: number) => {
      for (let i = 0; i < COUNT; i++) pulse[i] = Math.max(0, pulse[i] - dt * 1.6);
      for (const k of packets) {
        k.p += k.v * dt;
        if (k.p >= 1) {
          pulse[k.rev ? edges[k.e][0] : edges[k.e][1]] = 1;
          k.e = Math.floor(Math.random() * edges.length);
          k.p = 0;
          k.rev = Math.random() > 0.5;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const S = Math.min(W, H) * 0.38;
      // gentle floating drift of the whole shape
      const cx = W / 2 + Math.sin(t * 0.5) * S * 0.05;
      const cy = H / 2 + Math.sin(t * 0.7 + 1) * S * 0.06;
      const ry = t * 0.3;
      const rx = 0.35 + Math.sin(t * 0.23) * 0.2;
      const cyw = Math.cos(ry);
      const syw = Math.sin(ry);
      const cxw = Math.cos(rx);
      const sxw = Math.sin(rx);

      for (let i = 0; i < COUNT; i++) {
        const [ux, uy, uz] = pts[i];
        const m = 1 + morph * field(ux, uy, uz, t);
        const x = ux * m;
        const y = uy * m;
        const z = uz * m;
        const X1 = x * cyw + z * syw;
        const Z1 = -x * syw + z * cyw;
        const Y2 = y * cxw - Z1 * sxw;
        const Z2 = y * sxw + Z1 * cxw;
        px[i] = cx + X1 * S;
        py[i] = cy + Y2 * S;
        pz[i] = Z2; // -1 (far) .. 1 (near)
      }

      const base = Math.max(1, S * 0.012);

      // links, three depth buckets so far links are fainter
      ctx.lineWidth = Math.max(1, S * 0.004);
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        for (const [i, j] of edges) {
          const d = (pz[i] + pz[j]) / 2;
          if (Math.min(2, Math.floor(((d + 1) / 2) * 3)) !== b) continue;
          ctx.moveTo(px[i], py[i]);
          ctx.lineTo(px[j], py[j]);
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.2 + 0.22 * b})`;
        ctx.stroke();
      }

      // nodes
      for (let i = 0; i < COUNT; i++) {
        const k = (pz[i] + 1) / 2;
        const big = hub(i);
        const r = base * (big ? 1.9 : 1) * (0.6 + 0.8 * k);
        const glow = pulse[i];
        if (glow > 0.02) {
          ctx.beginPath();
          ctx.arc(px[i], py[i], r * (2.2 + 3.2 * (1 - glow)), 0, 6.2832);
          ctx.strokeStyle = `rgba(255,255,255,${0.55 * glow * (0.4 + 0.6 * k)})`;
          ctx.lineWidth = Math.max(1, S * 0.004);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(px[i], py[i], r, 0, 6.2832);
        ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.65 * k})`;
        ctx.fill();
      }

      // packets
      for (const k of packets) {
        const [i, j] = edges[k.e];
        const a = k.rev ? j : i;
        const bIdx = k.rev ? i : j;
        const x = px[a] + (px[bIdx] - px[a]) * k.p;
        const y = py[a] + (py[bIdx] - py[a]) * k.p;
        const depth = (pz[a] + (pz[bIdx] - pz[a]) * k.p + 1) / 2;
        ctx.beginPath();
        ctx.arc(x, y, base * (1.8 + depth), 0, 6.2832);
        ctx.fillStyle = `rgba(255,255,255,${0.18 + 0.15 * depth})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, base * (0.9 + 0.6 * depth), 0, 6.2832);
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      if (visible) {
        step(dt);
        draw();
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(cv);

    if (reduce) {
      t = 2;
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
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
      className="relative mx-auto aspect-square w-[min(100%,30rem)] sm:w-[min(100%,34rem)]"
      onMouseLeave={() => setActive(null)}
    >
      {/* soft glow behind the sphere */}
      <div className="pointer-events-none absolute inset-[18%] rounded-full bg-electric/15 blur-3xl" />
      {/* dashed ring */}
      <div className="pointer-events-none absolute inset-[6%] rounded-full border border-dashed border-white/55" />
      {/* sphere */}
      <div className="absolute inset-[14%]">
        <DotSphere />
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
              className={`relative grid h-11 w-11 place-items-center rounded-full border text-sm font-semibold transition-all duration-300 sm:h-14 sm:w-14 sm:text-base ${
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

      {/* Small screens: card appears centred over the sphere */}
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
