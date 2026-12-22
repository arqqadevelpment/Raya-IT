"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Award,
  Banknote,
  BrainCircuit,
  Building2,
  CalendarDays,
  ChevronDown,
  Cloud,
  Database,
  FileText,
  Flame,
  Handshake,
  Hotel,
  Info,
  Landmark,
  Layers,
  LifeBuoy,
  Menu,
  MonitorSmartphone,
  Newspaper,
  RadioTower,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";
import FlagMark from "./FlagMark";
import TopBar from "./TopBar";
import { menu, type MenuGroup } from "@/lib/site-map";
import { industries, services, solutions } from "@/content/home";

// Descriptions reuse the approved homepage copy; items without copy show the title only.
const descriptions = new Map(
  [...solutions.items, ...services.items, ...industries.items].map((i) => [i.title, i.description]),
);

const icons: Record<string, LucideIcon[]> = {
  "who-we-are": [Info, Users, Building2, Award, Handshake, FileText],
  solutions: [Cloud, ShieldCheck, MonitorSmartphone, Layers, BrainCircuit, RadioTower, Banknote],
  services: [ServerCog, ShieldCheck, Layers, BrainCircuit, Database, LifeBuoy],
  industries: [Landmark, RadioTower, Building2, Flame, ShoppingBag, Hotel, Award],
  "media-center": [Newspaper, CalendarDays],
};

const taglines: Record<string, string> = {
  "who-we-are": "Your Technology Partner for What’s Next.",
  solutions: "One Connected Portfolio. Endless Possibilities.",
  services: "Expertise Beyond Implementation.",
  industries: "Industry Knowledge. Technology That Delivers.",
  "media-center": "News, events and insights from Raya IT.",
};

const pill =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold";

function MegaPanel({ group, close }: { group: MenuGroup; close: () => void }) {
  const groupIcons = icons[group.slug] ?? [];
  return (
    <div className="rounded-[2rem] border-4 border-white bg-[#f6f7fb] p-2 text-ink shadow-[0_30px_80px_-20px_rgba(0,10,61,0.55)]">
      <div className="grid gap-2 lg:grid-cols-[300px_1fr]">
        {/* Feature card */}
        <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-navy via-deep to-deep p-7 text-white">
          <FlagMark className="pointer-events-none absolute bottom-5 right-5 z-0 h-32 w-32 text-electric/40" />
          {/* relative + z-10 keeps the text above the shapes */}
          <p className="relative z-10 text-2xl font-semibold leading-snug tracking-tight">{group.title}</p>
          <p className="relative z-10 mt-3 max-w-[14rem] text-base leading-relaxed text-white/70">
            {taglines[group.slug]}
          </p>
        </div>

        {/* Items */}
        <div className="flex flex-col px-5 pb-4 pt-5">
          <p className="text-sm font-medium text-ink/60">{group.title}</p>
          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {group.items.map((item, i) => {
              const Icon = groupIcons[i] ?? Layers;
              // Solutions items show title and sub-pages only (no description line).
              const desc = group.slug === "solutions" ? undefined : descriptions.get(item.title);
              return (
                <li key={item.slug}>
                  <div
                    className={`group/item flex gap-4 rounded-2xl p-3 ${
                      !desc && !item.children ? "items-center" : ""
                    } transition-colors hover:bg-white hover:shadow-[0_4px_24px_-8px_rgba(0,23,128,0.2)]`}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-[0_1px_6px_rgba(0,23,128,0.12)]">
                      <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/${group.slug}/${item.slug}`}
                        onClick={close}
                        className="block text-[0.95rem] font-semibold leading-snug text-navy hover:text-electric"
                      >
                        {item.title}
                      </Link>
                      {desc && (
                        <p className="mt-1 line-clamp-2 text-[0.8rem] leading-relaxed text-ink/60">
                          {desc}
                        </p>
                      )}
                      {/* The box itself expands on hover / focus to reveal the sub-pages. */}
                      {item.children && (
                        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover/item:grid-rows-[1fr] group-focus-within/item:grid-rows-[1fr]">
                          <div className="overflow-hidden">
                            <ul className="mt-2.5 space-y-0.5 border-t border-navy/10 pt-2.5">
                              {item.children.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    href={`/${group.slug}/${item.slug}/${c.slug}`}
                                    onClick={close}
                                    className="block rounded-md py-1 text-sm font-medium text-electric transition-colors hover:text-navy"
                                  >
                                    {c.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                    {item.children && (
                      <ChevronDown
                        size={18}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="mt-[15px] shrink-0 self-start text-electric transition-transform duration-300 group-hover/item:rotate-180 group-focus-within/item:rotate-180"
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* The "Not sure where to start?" call to action only appears in the Solutions and Services menus. */}
          {(group.slug === "solutions" || group.slug === "services") && (
            <div className="mt-auto flex items-end justify-between gap-6 pt-6">
              <div>
                <p className="text-sm font-semibold text-navy">Not sure where to start?</p>
                <p className="mt-0.5 text-sm text-ink/60">
                  Talk to our team and we will help you find the right fit.
                </p>
              </div>
              <Link
                href="/contact"
                onClick={close}
                className={`${pill} btn-glow btn-glow-light shrink-0 px-6 py-3`}
              >
                Contact us
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  // Close menus whenever the route changes (adjust state during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // The top bar shows only over the hero (the first section of every page). Once the hero has scrolled up behind
  // the header it slides away, and stays away in both scroll directions until the hero is back.
  const [topHidden, setTopHidden] = useState(false);
  useEffect(() => {
    const update = () => {
      const hero = document.querySelector("#main section");
      setTopHidden(!!hero && window.scrollY > 0 && hero.getBoundingClientRect().bottom <= 148);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const isActive = (slug: string) => pathname.startsWith(`/${slug}`);
  const current = menu.find((g) => g.slug === open);

  return (
    // h-0 sticky shell: the floating pill overlays the page's first section instead of pushing it down.
    <header
      ref={ref}
      onMouseLeave={() => setOpen(null)}
      className={`sticky top-0 z-50 h-0 transition-transform duration-300 ease-out motion-reduce:transition-none ${
        topHidden ? "-translate-y-12" : ""
      }`}
    >
      {/* Full-width frosted-glass bar behind the links, with a thin line along its bottom edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[148px] border-b border-white/20 bg-gradient-to-b from-navy/85 to-navy/65 shadow-[0_8px_32px_-12px_rgba(0,10,61,0.5),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl backdrop-saturate-150"
      />
      <div className="relative z-[60]" inert={topHidden} onMouseEnter={() => setOpen(null)}>
        <TopBar />
      </div>
      <div className="absolute inset-x-0 top-16">
        <div className="relative mx-auto max-w-page px-5 sm:px-8 lg:px-16 min-[1440px]:px-8">
          <div className="relative flex h-[68px] items-center justify-between text-white">
            <Link
              href="/"
              aria-label="Raya IT — home"
              className="shrink-0 [&_img]:!h-[34px] lg:[&_img]:!h-[30px] xl:[&_img]:!h-[34px] min-[1440px]:[&_img]:!h-[38px]"
            >
              <Logo variant="white" height={38} />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:ml-3 lg:flex xl:ml-4 xl:gap-1 min-[1440px]:ml-6">
              {menu.map((g) => {
                const cls = `flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium xl:px-2.5 xl:text-sm min-[1440px]:px-3 text-white transition-colors hover:bg-white/10 ${
                  open === g.slug || isActive(g.slug) ? "bg-white/10" : ""
                }`;
                // A plain link (e.g. Products) has no drop-down.
                return g.href ? (
                  <Link key={g.slug} href={g.href} onMouseEnter={() => setOpen(null)} className={cls}>
                    {g.title}
                  </Link>
                ) : (
                  <button
                    key={g.slug}
                    type="button"
                    aria-expanded={open === g.slug}
                    aria-haspopup="true"
                    onClick={() => setOpen(open === g.slug ? null : g.slug)}
                    onMouseEnter={() => setOpen(g.slug)}
                    className={cls}
                  >
                    {g.title}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${open === g.slug ? "rotate-180" : ""}`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              className="rounded-full p-2.5 text-white lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Desktop mega menu — floats below the pill; pt-3 bridges the hover gap. */}
          {current && (
            <div className="absolute left-1/2 top-full hidden w-[min(1120px,calc(100%-2rem))] -translate-x-1/2 pt-5 lg:block">
              <MegaPanel group={current} close={() => setOpen(null)} />
            </div>
          )}

          {/* Mobile menu */}
          {mobile && (
            <nav
              aria-label="Mobile"
              className="mt-3 max-h-[calc(100dvh-160px)] overflow-y-auto rounded-3xl bg-white text-ink shadow-2xl lg:hidden"
            >
              <ul className="divide-y divide-mist px-5 py-2">
                {menu.map((g) => (
                  <li key={g.slug}>
                    {g.href ? (
                      <Link href={g.href} className="block py-3.5 font-semibold text-navy">
                        {g.title}
                      </Link>
                    ) : (
                    <button
                      type="button"
                      aria-expanded={mobileOpen === g.slug}
                      onClick={() => setMobileOpen(mobileOpen === g.slug ? null : g.slug)}
                      className="flex w-full items-center justify-between py-3.5 text-left font-semibold text-navy"
                    >
                      {g.title}
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${mobileOpen === g.slug ? "rotate-180" : ""}`}
                      />
                    </button>
                    )}
                    {mobileOpen === g.slug && (
                      <ul className="space-y-1 pb-4 pl-2">
                        {g.items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={`/${g.slug}/${item.slug}`}
                              className="block py-1.5 text-sm font-medium text-ink"
                            >
                              {item.title}
                            </Link>
                            {item.children?.map((c) => (
                              <Link
                                key={c.slug}
                                href={`/${g.slug}/${item.slug}/${c.slug}`}
                                className="block py-1 pl-4 text-sm text-ink/65"
                              >
                                {c.title}
                              </Link>
                            ))}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li className="flex flex-col gap-2 py-4">
                  <Link href="/contact" className={`${pill} btn-glow py-3`}>
                    Contact Us
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
