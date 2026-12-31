import Image from "next/image";
import {
  Award,
  Check,
  MousePointerClick,
  PiggyBank,
  SmilePlus,
  TrendingUp,
  Users,
  Wrench,
  Zap,
  MonitorCog,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import CardFill from "@/components/CardFill";
import ComponentsRing from "@/components/ComponentsRing";
import UseCasesSlider from "@/components/UseCasesSlider";
import { Card } from "@/components/IndustriesSlider";
import PageHero from "@/components/PageHero";
import { Reveal, SplitHeading } from "@/components/motion";
import { Container, darkToFooter, turnToDark } from "@/components/ui";
import { industries } from "@/content/home";
import { componentIcons } from "@/components/workplace-icons";
import type { WorkplaceDetail } from "@/content/digital-workplace";

const valueIcons: Record<string, LucideIcon> = {
  award: Award,
  team: Users,
  wrench: Wrench,
  reliability: ShieldCheck,
  productivity: TrendingUp,
  efficiency: Zap,
  morale: SmilePlus,
  savings: PiggyBank,
  convenience: MousePointerClick,
};

const card =
  "group relative h-full overflow-hidden rounded-2xl border border-white/80 bg-white/65 p-6 backdrop-blur-md transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_36px_-18px_rgba(0,23,128,0.6)]";

// The page is one continuous gradient (white, light blue, navy) into the footer blend. Each section starts on the
// colour the one above ends with. The soft turn to dark is in the last light section: Use Cases, or Components
// when a solution has no use cases.
export default function WorkplaceDetailPage({ d }: { d: WorkplaceDetail }) {
  // Only the sectors listed for this solution (matched to the home page's industry cards).
  const cards = d.industries.flatMap((name) => {
    const key = name.toLowerCase().split(" ")[0];
    const hit = industries.items.find((i) => i.title.toLowerCase().includes(key));
    return hit ? [hit] : [];
  });

  const componentsHeading = (
    <>
      <p className="text-base text-ink/65">Solution</p>
      <SplitHeading
        text={d.componentsTitle}
        accent={d.componentsTitle.split(" ").slice(-1)[0]}
        accentClassName="text-electric"
        className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
      />
    </>
  );

  return (
    <>
      <PageHero
        title={d.title}
        trail={[
          { title: "Solutions", href: "/solutions" },
          { title: "Digital Workplace Solutions", href: "/solutions/digital-workplace" },
        ]}
      />

      {/* Introduction */}
      <section
        className={`bg-gradient-to-b from-white py-20 sm:py-28 ${d.useCases ? "to-[#f1f7fd]" : "to-[#e2eefb]"}`}
      >
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-base text-ink/60">Introduction</p>
            <SplitHeading
              text={d.title}
              accent={d.title.split(" ").slice(-1)[0]}
              accentClassName="text-electric"
              className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
            />
            {d.questions && (
              <ul className="mt-8 space-y-3">
                {d.questions.map((q) => (
                  <li key={q} className="flex gap-3 text-base font-medium leading-snug text-navy">
                    <Check size={20} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
                    {q}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/70">
              {d.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={d.image}
                alt={d.title}
                fill
                unoptimized
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Components */}
      <section
        className={`relative -mt-0.5 py-20 sm:py-28 ${d.useCases ? "bg-gradient-to-b from-[#f1f7fd] to-[#e2eefb]" : turnToDark}`}
      >
        <Container>
          {/* List + icon ring when every component has a description; otherwise (Low Current) title cards. */}
          {d.components.every((c) => c.text) ? (
            <ComponentsRing items={d.components} heading={componentsHeading} />
          ) : (
            <>
              {componentsHeading}
              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {d.components.map((c, i) => (
                  <li key={c.title}>
                    <Reveal delay={(i % 3) * 0.08} className="h-full">
                      <div className={card}>
                        <CardFill />
                        <div className="relative flex items-center justify-between">
                          {(() => {
                            const Icon = (c.icon && componentIcons[c.icon]) || MonitorCog;
                            return (
                              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-electric to-navy text-white shadow-[0_10px_24px_-10px_rgba(1,101,232,0.7),inset_0_1px_0_rgba(255,255,255,0.35)] transition-[scale,background-color] duration-300 group-hover:scale-105 group-hover:bg-white/15 group-hover:bg-none">
                                <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                              </span>
                            );
                          })()}
                        </div>
                        <h3 className="relative mt-6 text-xl font-semibold leading-snug text-navy transition-colors duration-300 group-hover:text-white">{c.title}</h3>
                        {c.text && <p className="relative mt-3 text-sm leading-relaxed text-ink/75 transition-colors duration-300 group-hover:text-white/90">{c.text}</p>}
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </section>

      {d.useCases && (
        <section className={`relative -mt-0.5 py-20 sm:py-28 ${turnToDark}`}>
          {/* -mb-8 cancels the slider's own bottom padding (room for the card shadows). */}
          <Container className="-mb-8">
            <UseCasesSlider
              items={d.useCases}
              heading={
                <>
                  <p className="text-base text-ink/65">Use Cases</p>
                  <SplitHeading
                    text="Use Cases"
                    accent="Cases"
                    accentClassName="text-electric"
                    className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
                  />
                </>
              }
            />
          </Container>
        </section>
      )}

      {d.value && (
        <section className="relative -mt-0.5 overflow-hidden bg-[linear-gradient(to_bottom,#5a8ad2_0,#4a7cc9_4rem,#3b6dbf_8rem,#2d5fb5_12rem,#204faa_16rem,#153fa0_20rem,#0a2f96_24rem,#04228a_28rem,#001780_35rem,#001780_100%)] py-20 sm:py-28">
          <Image
            /* Faint, and faded out at the top and bottom, so the page gradient runs through it. */
            src="/images/workplace/added-value-bg.webp"
            alt=""
            fill
            unoptimized
            aria-hidden="true"
            sizes="100vw"
            className="object-cover object-[78%_center] opacity-30 [mask-image:linear-gradient(to_bottom,transparent_8%,black_45%,black_60%,transparent)]"
          />
          <Container className="relative">
            <div>
              <p className="text-base text-white">Why Raya</p>
              <SplitHeading
                text={d.valueTitle ?? "Raya Added Value"}
                accent="Added Value"
                accentClassName="text-white"
                className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
              />
              <ul className="mt-12 grid gap-x-14 gap-y-8 md:grid-cols-2">
                {d.value.map((v, i) => {
                  const Icon = (v.icon && valueIcons[v.icon]) || Award;
                  return (
                    <li key={v.title ?? v.text}>
                      <Reveal delay={Math.min(i, 4) * 0.05} y={20}>
                        <div className="flex items-center gap-5">
                          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md">
                            <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                          </span>
                          <div>
                            {v.title && <h3 className="text-lg font-semibold text-white">{v.title}</h3>}
                            {v.text && (
                              <p className={`${v.title ? "mt-1" : ""} text-base leading-relaxed text-white/90`}>
                                {v.text}
                              </p>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Container>
        </section>
      )}

      {/* Industries: the home page's industry cards, limited to the sectors this solution serves */}
      <section
        className={`relative -mt-0.5 py-20 sm:py-28 ${d.value ? "bg-gradient-to-b from-[#001780] to-[#000e52] text-white" : darkToFooter}`}
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <SplitHeading
                text={"Industries \n we serve"}
                accent="serve"
                accentClassName="text-white"
                className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="text-lg leading-relaxed text-white/95">{industries.text}</p>
            </Reveal>
          </div>
        </Container>
        <Container className="mt-14">
          <ul
            className={`grid gap-4 sm:grid-cols-2 ${cards.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
          >
            {cards.map((item) => (
              <li key={item.title}>
                <Card item={item} fluid />
              </li>
            ))}
          </ul>
        </Container>
      </section>

    </>
  );
}
