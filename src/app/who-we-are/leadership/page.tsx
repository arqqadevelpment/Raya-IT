import type { Metadata } from "next";
import DirectorCard, { DirectorPhoto } from "@/components/DirectorCard";
import PageHero from "@/components/PageHero";
import { Reveal, SplitHeading } from "@/components/motion";
import { Container } from "@/components/ui";
import { directors } from "@/content/leadership";

export const metadata: Metadata = { title: "Leadership" };

export default function LeadershipPage() {
  const [ceo, ...team] = directors;

  return (
    <>
      <PageHero
        title="Leadership"
        trail={[{ title: "Who We Are" }]}
        video="/leadership-hero.mp4"
      />

      {/* One continuous gradient: the turn from light to dark is spread over the whole CEO section and the
          top of the team section, on one smooth curve. The stops belong together: recalculate them as a set. */}

      {/* CEO */}
      <section className="relative bg-[linear-gradient(to_bottom,#ffffff_0,#fafcfe_calc(100%-48rem),#ecf4fc_calc(100%-42rem),#dfecfb_calc(100%-36rem),#cfe2f8_calc(100%-30rem),#bed6f4_calc(100%-24rem),#a6c6ef_calc(100%-18rem),#8eb4e7_calc(100%-12rem),#73a0de_calc(100%-6rem),#5a8ad2_100%)] py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal
            className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl lg:max-w-none"
          >
            <DirectorPhoto d={ceo} sizes="(min-width: 1024px) 36rem, 100vw" />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-base text-ink/65">
                {ceo.role.toUpperCase()}
              </p>
            </Reveal>
            <SplitHeading
              text={ceo.name}
              accent="Abbas"
              accentClassName="text-electric"
              className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-3 text-lg font-medium text-electric">{ceo.org}</p>
            </Reveal>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-ink/90">
              {ceo.bio.map((p, i) => (
                <Reveal key={i} delay={0.12 + 0.08 * i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Management team */}
      <section className="relative -mt-0.5 bg-[linear-gradient(to_bottom,#5a8ad2_0,#4578c7_5rem,#3567bb_10rem,#2658af_15rem,#1b48a5_20rem,#11399c_25rem,#092d95_30rem,#05248c_36rem,#021b84_42rem,#00167a_50rem,#000e52_100%)] py-20 text-white sm:py-28">
        <Container>
          <SplitHeading
            text="Management Team"
            accent="Team"
            accentClassName="text-white"
            className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
          />
          <div className="mt-14 grid items-start gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((d, i) => (
              <DirectorCard key={d.slug} d={d} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
