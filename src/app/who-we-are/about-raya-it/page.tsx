import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Building2, Eye, MapPin, Target, TrendingUp, Users, type LucideIcon } from "lucide-react";
import CardFill from "@/components/CardFill";
import PageHero from "@/components/PageHero";
import { JourneyTimeline, RegionNetwork } from "@/components/AboutVisuals";
import {
  Counter,
  Reveal,
  ScrollWords,
  SplitHeading,
} from "@/components/motion";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "About Raya IT" };

// Content taken from https://raya-it.net/about-raya/ (verify figures before launch).
const intro =
  "Raya Information Technology, the leading system integrator, was established in 1998 with a vision to lead the information technology market depending on its dynamic portfolio.";

const statement =
  "Building on the fact that sustainable growth starts with strong roots, Raya Information Technology helped over 1000+ customers in all market sectors in adopting new technologies and achieving higher levels of business performance.";

const paragraphs = [
  "With a regional presence across MEA region through 3 regional offices in Egypt, Saudi Arabia and United Arab Emirates, we serve customers in the sectors of financial services (FSI), Telecommunications, Public, Oil & Gas, Hospitality, Commercial and Retail.",
  "Raya Extensive Expertise in the field of system integration and technology consultancy uniquely positions it as the Digital Transformation enabler bridging the gap between legacy and future technologies.",
];

const offering =
  "Our offering ranges from ATM & Self Service solutions, infrastructure solutions, Oracle Apps & Tech Solutions to Data Center, Co-location and Cloud Solutions using its large pool of 900+ certified skilled team and leveraging its unique portfolio of class A technology vendors.";

const vision =
  "To be the leading system integrator regionally, recognized for our customer-centric approach and technological expertise";
const mission =
  "Empower businesses through cutting-edge digital transformation innovations, that drive efficiency, excellence and sustainable growth";

const facts = [
  { to: 1000, suffix: "+", decimals: 0, label: "Customers", Icon: Users },
  { to: 6, suffix: "", decimals: 0, label: "Subsidiaries", Icon: Building2 },
  { to: 1500, suffix: "+", decimals: 0, label: "Qualified Experts", Icon: Award },
  { to: 18.7, suffix: "", decimals: 1, label: "Billion EGP Turnover", Icon: TrendingUp },
];

const offices = [
  { name: "Head Office", place: "6th of October, Egypt" },
  { name: "Raya Saudi", place: "Riyadh, Saudi Arabia" },
  { name: "Raya UAE", place: "Dubai Internet City" },
  { name: "Raya Middle East", place: "Abu Dhabi, UAE" },
  { name: "Raya East Africa", place: "Dar Es Salaam, Tanzania" },
];

const sections = [
  { id: "mission-vision", label: "Mission & Vision" },
  { id: "our-journey", label: "Our Journey" },
  { id: "key-facts", label: "Key Facts" },
  { id: "regional-presence", label: "Regional Presence" },
];

// See-through glass card matching the home page Solutions cards: the page gradient shows through, with a
// light blue tint so the cards still stand out on the pale part of the page.
const glassCard =
  "group relative overflow-hidden rounded-xl border bg-gradient-to-br from-white/50 via-[#b9d6ff]/30 to-[#5b96f5]/30 text-navy backdrop-blur-xl backdrop-saturate-150 transition-[transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_22px_36px_-18px_rgba(0,23,128,0.6)]";

// Edge of the glass: white on Vision / Mission, soft sky blue on Key Facts.
const whiteEdge =
  "border-white/60 shadow-[0_22px_30px_-30px_rgba(0,23,128,0.6),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_0_28px_rgba(255,255,255,0.25)]";
const skyEdge =
  "border-sky/60 shadow-[0_22px_30px_-30px_rgba(0,23,128,0.6),inset_0_1px_0_rgba(255,255,255,0.3),inset_0_0_28px_rgba(255,255,255,0.12)]";

function CardRule() {
  return (
    <span
      aria-hidden="true"
      className="relative mt-5 block h-px bg-navy/15 transition-colors duration-300 group-hover:bg-white/35"
    />
  );
}

function FactCard({ Icon, label, children }: { Icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className={`${glassCard} ${skyEdge} flex flex-col p-6`}>
      <dt className="relative z-10 order-2 mt-4 text-sm leading-snug text-ink/80 transition-colors duration-300 group-hover:text-white/85">
        {label}
      </dt>
      <dd className="order-1 flex flex-1 flex-col">
        <CardFill />
        <Icon
          size={36}
          strokeWidth={1.5}
          aria-hidden="true"
          className="relative text-electric transition-colors duration-300 group-hover:text-white"
        />
        <span className="relative mt-8 block font-bold tracking-tight text-navy transition-colors duration-300 group-hover:text-white">
          {children}
        </span>
        <span className="mt-auto block">
          <CardRule />
        </span>
      </dd>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Raya IT"
        trail={[{ title: "Who We Are" }]}
        intro={intro}
        video="/about-hero.mp4"
      />

      <nav aria-label="On this page" className="sticky top-[100px] z-30 border-b border-white/10 bg-navy/85 backdrop-blur-xl">
        <Container className="flex gap-6 overflow-x-auto py-3 text-sm font-medium">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap text-white/80 hover:text-white">
              {s.label}
            </a>
          ))}
        </Container>
      </nav>

      {/* From here to the footer the page is one continuous gradient (white, light blue, mid-blue, navy), like
          the home page: each section starts on the exact colour the one above ends with. */}

      {/* Overview */}
      <section className="bg-gradient-to-b from-white to-[#eaf3fd] py-20 sm:py-28">
        <Container>
          <ScrollWords
            text={statement}
            className="max-w-4xl text-2xl font-medium leading-snug text-navy sm:text-4xl"
          />
          <div className="mt-16 grid gap-6 text-lg leading-relaxed text-ink/70 md:grid-cols-2 md:gap-12">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="relative -mt-0.5 scroll-mt-36 bg-gradient-to-b from-[#eaf3fd] to-[#d2e4f8] py-20 sm:py-24">
        <Container>
          <SplitHeading
            text="Mission & Vision"
            accent="Vision"
            accentClassName="text-electric"
            className="text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              { Icon: Eye, label: "Vision", text: vision },
              { Icon: Target, label: "Mission", text: mission },
            ].map(({ Icon, label, text }, i) => (
              <Reveal key={label} delay={0.12 * i} className="h-full">
                <div className={`${glassCard} ${whiteEdge} h-full p-8 sm:p-10`}>
                  <CardFill />
                  <Icon
                    size={36}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="relative text-electric transition-colors duration-300 group-hover:text-white"
                  />
                  <h3 className="relative mt-6 text-2xl font-normal leading-snug tracking-tight text-navy transition-colors duration-300 group-hover:text-white">
                    {label}
                  </h3>
                  <CardRule />
                  <p className="relative mt-5 text-lg leading-relaxed text-ink/80 transition-colors duration-300 group-hover:text-white/90 sm:text-xl">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Journey */}
      <section id="our-journey" className="relative -mt-0.5 scroll-mt-36 bg-gradient-to-b from-[#d2e4f8] to-[#a9cbf1] py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <SplitHeading
              text="Our Journey"
              accent="Journey"
              accentClassName="text-electric"
              className="text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
            />
            <Reveal delay={0.15}>
              <p className="text-lg leading-relaxed text-ink/80">{offering}</p>
            </Reveal>
          </div>
          <JourneyTimeline />
        </Container>
      </section>

      {/* Key Facts */}
      <section id="key-facts" className="relative -mt-0.5 scroll-mt-36 bg-[linear-gradient(to_bottom,#a9cbf1_0%,#8fb8eb_30%,#6a9ade_65%,#4a7fcc_100%)] py-20 sm:py-24">
        <Container>
          <SplitHeading
            text="Key Facts"
            accent="Facts"
            accentClassName="text-navy"
            className="text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
          />
          <Reveal className="mt-12">
            {/* Same glass cards; the numbers count up on scroll */}
            <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {facts.map(({ Icon, ...f }) => (
                <FactCard key={f.label} Icon={Icon} label={f.label}>
                  <span className="text-4xl">
                    <Counter to={f.to} suffix={f.suffix} decimals={f.decimals} />
                  </span>
                </FactCard>
              ))}
              <FactCard Icon={MapPin} label="Geo Coverage">
                <span className="text-2xl leading-snug">Egypt, Saudi Arabia &amp; GCC</span>
              </FactCard>
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* Regional Presence */}
      <section id="regional-presence" className="relative -mt-0.5 scroll-mt-36 bg-[linear-gradient(to_bottom,#4a7fcc_0%,#3c71c2_8%,#2c61b7_16%,#1c4ca9_26%,#0e369a_38%,#05228a_52%,#001578_68%,#001161_84%,#000e52_100%)] py-24 text-white sm:py-32">
        <Container>
          <SplitHeading
            text="Regional Presence"
            accent="Presence"
            accentClassName="text-white"
            className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl"
          />
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
                <RegionNetwork />
              </div>
            </Reveal>
            <div>
              <ul className="divide-y divide-white/20 border-y border-white/20">
                {offices.map((o, i) => (
                  <Reveal key={o.name} delay={0.06 * i}>
                    <li className="flex items-baseline justify-between gap-4 py-4">
                      <span className="font-semibold">{o.name}</span>
                      <span className="text-right text-sm text-white/80">{o.place}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
              <Link
                href="/contact#offices"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky hover:text-white"
              >
                Offices and contact details
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
