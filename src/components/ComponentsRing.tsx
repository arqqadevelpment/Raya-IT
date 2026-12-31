"use client";

// Solution components without cards: a list where one item is open at a time, next to a ring of icons. The open item's
// icon is shown large in the middle and marked on the ring. On phones and tablets only the list is shown.

import type { ReactNode } from "react";
import { useId, useState } from "react";
import { MonitorCog, Plus } from "lucide-react";
import { componentIcons } from "./workplace-icons";
import type { DetailItem } from "@/content/digital-workplace";

const iconFor = (item: DetailItem) => (item.icon && componentIcons[item.icon]) || MonitorCog;

// Ring radius as a share of the stage width.
const RADIUS = 42;

export default function ComponentsRing({ items, heading }: { items: DetailItem[]; heading: ReactNode }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const slice = 360 / items.length;

  return (
    <div>
      {heading}
      {/* The heading sits outside the grid so the ring is centred on the list itself. */}
      <div className="mt-10 grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] xl:gap-24">
        <ul className="border-t border-navy/20">
          {items.map((u, i) => {
            const Icon = iconFor(u);
            const open = i === active;
            return (
              <li key={u.title} className="relative border-b border-navy/20">
                {/* Line that fills in under the open item */}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-px left-0 h-0.5 w-full origin-left bg-gradient-to-r from-navy to-electric transition-transform duration-500 motion-reduce:transition-none ${open ? "scale-x-100" : "scale-x-0"}`}
                />
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-${i}`}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-center gap-4 py-4 text-left text-navy"
                  >
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" className="shrink-0 lg:hidden" />
                    <span
                      className={`flex-1 text-lg leading-snug transition-[translate,font-weight] duration-300 sm:text-xl ${open ? "font-semibold" : "font-medium lg:group-hover:translate-x-1.5"}`}
                    >
                      {u.title}
                    </span>
                    <Plus
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className={`shrink-0 transition-[rotate,opacity] duration-300 ${open ? "rotate-45 opacity-0" : "opacity-70 group-hover:opacity-100"}`}
                    />
                  </button>
                </h3>
                <div
                  id={`${id}-${i}`}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 pl-10 text-base leading-relaxed text-ink/75 lg:pl-0">{u.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* The negative margins let the ring be taller than the list without pushing the list down.
          Same choice as the list, for the mouse only (the list is the accessible control). */}
        <div aria-hidden="true" className="relative mx-auto -my-16 hidden aspect-square w-full max-w-[30rem] lg:block">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
            <circle cx="50" cy="50" r={RADIUS} className="stroke-electric/30" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="31" className="stroke-electric/40" strokeWidth="0.3" strokeDasharray="0.6 1.6" />
            {/* Arc centred on the open item */}
            <g
              className="transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: `rotate(${active * slice - 90 - slice / 2}deg)`, transformOrigin: "50px 50px" }}
            >
              <circle
                cx="50"
                cy="50"
                r={RADIUS}
                pathLength={360}
                strokeDasharray={`${slice} 360`}
                strokeLinecap="round"
                strokeWidth="0.9"
                className="stroke-electric"
              />
            </g>
          </svg>

          <div className="absolute inset-[21%] rounded-full border border-white bg-white/50 shadow-[0_20px_50px_-24px_rgba(0,23,128,0.35)]" />
          <div className="absolute inset-[28%] rounded-full bg-gradient-to-br from-electric to-navy shadow-[0_30px_60px_-20px_rgba(0,23,128,0.7),inset_0_1px_0_rgba(255,255,255,0.4)]">
            {items.map((u, i) => {
              const Icon = iconFor(u);
              return (
                <span
                  key={u.title}
                  className={`absolute inset-0 grid place-items-center text-white transition-[scale,opacity] duration-500 motion-reduce:transition-none ${i === active ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
                >
                  <Icon strokeWidth={1.1} className="h-[44%] w-[44%]" />
                </span>
              );
            })}
          </div>

          {items.map((u, i) => {
            const Icon = iconFor(u);
            const a = ((i * slice - 90) * Math.PI) / 180;
            return (
              <button
                key={u.title}
                type="button"
                tabIndex={-1}
                onClick={() => setActive(i)}
                style={{
                  left: `${(50 + RADIUS * Math.cos(a)).toFixed(2)}%`,
                  top: `${(50 + RADIUS * Math.sin(a)).toFixed(2)}%`,
                }}
                className={`absolute grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-[scale,background-color,color,border-color] duration-300 ${
                  i === active
                    ? "scale-110 border-white bg-navy text-white"
                    : "border-electric/30 bg-white text-navy shadow-[0_10px_24px_-14px_rgba(0,23,128,0.5)] hover:scale-105 hover:border-electric"
                }`}
              >
                <Icon size={26} strokeWidth={1.6} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
