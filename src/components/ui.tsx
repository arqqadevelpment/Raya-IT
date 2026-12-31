import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

/**
 * One continuous page gradient (white, light blue, mid-blue, navy) for single-section inner pages. Ends on
 * #000e52, where the footer blend starts (see FooterCta). Keep loose text in the top half; cards can sit anywhere.
 */
export const pageGradient =
  "relative bg-[linear-gradient(to_bottom,#ffffff_0%,#fafcfe_8%,#f0f6fd_14%,#e0edfb_20%,#cce0f8_26%,#afccf1_33%,#8eb5e8_40%,#6493d6_50%,#3e70c1_60%,#1e4ca8_70%,#07288f_79%,#00167a_85%,#001164_90%,#000f56_95%,#000e52_100%)]";

/**
 * The soft turn from light to dark on multi-section gradient pages, eased over many small steps so no band shows.
 * `turnToDark` starts on #e2eefb (light, navy text); the next section is `darkToFooter` (white text), which ends on
 * #000e52 where the footer blend starts. The turn is spread over about 75rem, on one smooth curve across the join:
 * recalculate them together rather than changing one by hand.
 * The turn runs behind the content of both sections, so both sections keep the normal py-20 sm:py-28.
 */
export const turnToDark =
  "bg-[linear-gradient(to_bottom,#e2eefb_0,#e2eefb_calc(100%-40rem),#deecfb_calc(100%-37rem),#d6e7fa_calc(100%-34rem),#cee1f8_calc(100%-31rem),#c1d8f5_calc(100%-27rem),#b2cef2_calc(100%-23rem),#9ec0ec_calc(100%-18rem),#8bb2e7_calc(100%-13rem),#77a4e0_calc(100%-8rem),#6997d9_calc(100%-4rem),#5a8ad2_100%)]";
export const darkToFooter =
  "bg-[linear-gradient(to_bottom,#5a8ad2_0,#4a7cc9_4rem,#3b6dbf_8rem,#2d5fb5_12rem,#204faa_16rem,#153fa0_20rem,#0a2f96_24rem,#04228a_28rem,#00177e_32rem,#001269_36rem,#000e52_100%)] text-white";

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
        onDark ? "text-sky" : "text-electric"
      }`}
    >
      {children}
    </p>
  );
}

// Glowing gradient-stroke button (see .btn-glow in globals.css). Variants kept for call-site compatibility.
const base =
  "btn-glow group inline-flex items-center justify-center gap-3 rounded-2xl px-8 py-4 text-sm font-semibold";

export function ButtonLink({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "navy" | "outline" | "outlineLight";
  /** "light" = white fill, for buttons that sit on white / light backgrounds. */
  tone?: "dark" | "light";
}) {
  return (
    <Link href={href} className={`${base}${tone === "light" ? " btn-glow-light" : ""}`}>
      {children}
      <ArrowRight
        size={16}
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/** Sitemap rule: every "Read More" opens its destination in a new tab. */
export function ReadMore({ href, label = "Read More" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-navy"
    >
      {label}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
      <span className="sr-only"> (opens in a new tab)</span>
    </Link>
  );
}
