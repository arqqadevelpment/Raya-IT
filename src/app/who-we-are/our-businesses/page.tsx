import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { Counter, Reveal, SplitHeading } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";
import { businesses } from "@/content/businesses";

export const metadata: Metadata = { title: "Our Businesses" };

// One continuous gradient down the page: each section starts on the colour the one above ends with. The turn from
// light to dark is spread over the last three sections, on one smooth curve, so no part of it changes quickly.
// The stops belong together: recalculate them as a set rather than changing one by hand.
const backgrounds = [
  "bg-gradient-to-b from-white to-[#f1f7fd]",
  "bg-[linear-gradient(to_bottom,#f1f7fd_0%,#e8f2fc_35%,#dbeafa_70%,#cde1f8_100%)]",
  "bg-[linear-gradient(to_bottom,#cde1f8_0%,#c1d8f5_20%,#b0ccf1_40%,#a0c1ed_55%,#8eb5e8_70%,#80abe3_80%,#6e9cdb_90%,#5b8bd2_100%)]",
  "bg-[linear-gradient(to_bottom,#5b8bd2_0%,#497bc9_10%,#396bbe_20%,#2a5cb2_30%,#1d4ca8_40%,#123c9e_50%,#092c94_60%,#031e86_70%,#001575_80%,#001161_90%,#000e52_100%)] text-white",
];

export default function OurBusinessesPage() {
  return (
    <>
      <PageHero
        title="Our Businesses"
        trail={[{ title: "Who We Are" }]}
        video="/businesses-hero.mp4"
      />

      <nav aria-label="On this page" className="sticky top-[100px] z-30 border-b border-white/10 bg-navy/85 backdrop-blur-xl">
        <Container className="flex gap-6 overflow-x-auto py-3 text-sm font-medium">
          {businesses.map((b) => (
            <a key={b.id} href={`#${b.id}`} className="whitespace-nowrap text-white/80 hover:text-white">
              {b.name}
            </a>
          ))}
        </Container>
      </nav>

      {businesses.map((b, i) => {
        const flip = i % 2 === 1;
        const dark = i === businesses.length - 1;
        return (
          <section
            key={b.id}
            id={b.id}
            className={`relative scroll-mt-36 py-20 sm:py-28 ${i > 0 ? "-mt-0.5" : ""} ${backgrounds[i]}`}
          >
            <Container className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal
                className={`relative min-h-[20rem] w-full overflow-hidden rounded-3xl lg:min-h-0 ${flip ? "lg:order-2" : ""}`}
              >
                {b.zoomOut ? (
                  <>
                    <Image
                      src={b.image}
                      alt=""
                      fill
                      unoptimized
                      aria-hidden="true"
                      sizes="(min-width: 1024px) 40rem, 100vw"
                      className="scale-110 object-cover blur-2xl"
                    />
                    <div
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2"
                      style={{
                        height: `${b.zoomOut * 100}%`,
                        maskImage:
                          "linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)",
                      }}
                    >
                      <Image
                        src={b.image}
                        alt={`${b.name}`}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 40rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </>
                ) : (
                  <Image
                    src={b.image}
                    alt={`${b.name}`}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 40rem, 100vw"
                    className="object-cover"
                  />
                )}
              </Reveal>

              <div className={flip ? "lg:order-1" : ""}>
                <Reveal>
                  <p className={`text-base ${dark ? "text-white/90" : "text-ink/60"}`}>{String(i + 1).padStart(2, "0")}</p>
                </Reveal>
                <SplitHeading
                  text={b.name}
                  accent={b.accent}
                  accentClassName={dark ? "text-white" : "text-electric"}
                  className={`mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl ${dark ? "text-white" : "text-navy"}`}
                />
                <div className={`mt-6 space-y-4 text-base leading-relaxed sm:text-lg ${dark ? "text-white/90" : "text-ink/80"}`}>
                  {b.paragraphs.map((p, k) => (
                    <Reveal key={k} delay={0.1 + 0.08 * k}>
                      <p>{p}</p>
                    </Reveal>
                  ))}
                </div>

                {b.stats.length > 0 && (
                  <Reveal delay={0.2} className="mt-8">
                    <dl className={`grid overflow-hidden rounded-2xl border sm:grid-cols-2 ${dark ? "border-white/20 bg-white/10 backdrop-blur-md" : "border-white/70 bg-white/80"}`}>
                      {b.stats.map((s) => (
                        <div key={s.label} className="flex flex-col border-b border-mist p-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                          <dd className={`order-1 text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>
                            <Counter to={s.to} suffix={s.suffix ?? ""} group={false} />
                          </dd>
                          <dt className={`order-2 mt-2 text-sm leading-snug ${dark ? "text-white/75" : "text-ink/65"}`}>{s.label}</dt>
                        </div>
                      ))}
                    </dl>
                  </Reveal>
                )}

                {b.href && (
                  <Reveal delay={0.25} className="mt-8">
                    <ButtonLink href={b.href} tone={dark ? "dark" : "light"}>
                      Visit website
                      <span className="sr-only"> (opens in a new tab)</span>
                    </ButtonLink>
                  </Reveal>
                )}
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
