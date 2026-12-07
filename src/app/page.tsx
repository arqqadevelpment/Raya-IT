import Image from "next/image";
import { Award, Building2, Users } from "lucide-react";
import HeroVideo from "@/components/HeroVideo";
import HowWeDeliver from "@/components/HowWeDeliver";
import IndustriesSlider from "@/components/IndustriesSlider";
import ServicesOrbit from "@/components/ServicesOrbit";
import SolutionsGrid from "@/components/SolutionCards";
import {
  Counter,
  Marquee,
  ParallaxBg,
  Reveal,
  ScrollWords,
  SplitHeading,
} from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";
import {
  discover,
  hero,
  industries,
  partners,
  services,
  solutions,
  sustainability,
} from "@/content/home";
import { partnerLogos, type Partner } from "@/content/partners";

// One thin line icon per key fact (keyed by the label in the content file).
const factIcons: Record<string, typeof Users> = {
  Customers: Users,
  "Qualified Experts": Award,
  Subsidiaries: Building2,
};

export default function Home() {
  return (
    <>
      {/* 01 — Hero: looping wave video background */}
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-deep pt-28 text-white">
        <HeroVideo />

        <Container className="relative flex flex-1 flex-col items-center justify-center py-24 text-center">
          <SplitHeading
            as="h1"
            text={hero.headline}
            delay={0.15}
            className="whitespace-nowrap text-[clamp(1.6rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight"
          />
          <Reveal delay={0.55} className="mx-auto mt-8 max-w-2xl">
            <p className="text-lg leading-relaxed text-white/75">{hero.text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href={hero.secondary.href} variant="outlineLight">
                {hero.secondary.label}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 02 — Discover Raya IT: city-of-light artwork on the right, copy on the left */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#eaf3fd] pb-24 pt-24 sm:pb-32 sm:pt-32">
        <ParallaxBg strength={10} className="opacity-40 lg:opacity-100">
          <Image
            src="/images/home/discover-bg.webp"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="select-none object-cover object-right"
          />
        </ParallaxBg>
        <Container className="relative">
          <div className="flex max-w-xl flex-col">
            <Reveal>
              <p className="text-base text-grey">{discover.eyebrow}</p>
            </Reveal>
            <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              <SplitHeading as="span" text="Your Technology Partner" className="block text-navy" />
              <SplitHeading
                as="span"
                text="for What’s Next."
                delay={0.2}
                gradient
                className="block text-electric"
              />
            </h2>
            <div className="mt-7 space-y-4 text-base leading-relaxed text-ink/70 sm:text-lg">
              {discover.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-8">
              <ButtonLink href={discover.cta.href} tone="light">{discover.cta.label}</ButtonLink>
            </Reveal>
          </div>

          {/* Stats: one bordered container, divided cells */}
          <Reveal delay={0.1} className="mt-12 max-w-3xl">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {discover.facts.map((f) => {
                const Icon = factIcons[f.label];
                return (
                <div key={f.label} className="flex flex-col rounded-2xl border border-mist bg-white/50 p-6 backdrop-blur-md">
                  <Icon size={28} strokeWidth={1.6} className="mb-5 text-electric" aria-hidden="true" />
                  <dd className="order-1 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                    <Counter to={f.to} suffix={f.suffix} group={f.group} replay />
                  </dd>
                  <dt className="order-2 mt-4 text-sm leading-snug text-ink/65">{f.label}</dt>
                </div>
                );
              })}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* 03 — Solutions */}
      <section className="relative overflow-hidden bg-[linear-gradient(to_bottom,#eaf3fd_0%,#d2e4f8_16%,#a9cbf1_34%,#7eace6_52%,#568ad3_68%,#3d74c4_82%,#3069c0_92%,#2b66bd_100%)] py-24 sm:py-32" id="solutions">
        <Container className="relative">
          <SolutionsGrid
            eyebrow={solutions.eyebrow}
            headline={solutions.headline}
            accent={solutions.accent}
            text={solutions.text}
            cardCta={solutions.cardCta}
            items={solutions.items}
          />
        </Container>
      </section>

      {/* 04 — Services (orbit: dot-mesh sphere with numbered service nodes) */}
      <section className="relative -mt-px overflow-hidden bg-[linear-gradient(to_bottom,#2b66bd_0%,#2963bf_20%,#2460c2_45%,#1f5cc4_75%,#1b58c6_100%)] py-24 text-white sm:py-32" id="services">
        <Container className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-base text-white/70">{services.eyebrow}</p>
            </Reveal>
            <SplitHeading
              text={services.headline}
              accent={services.accent}
              accentClassName="text-white"
              className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-white/80">{services.text}</p>
            </Reveal>
          </div>
          <div className="mt-20 sm:mt-24 lg:mt-36">
            <ServicesOrbit items={services.items} cta={services.cardCta} />
          </div>
        </Container>
      </section>

      {/* 04b — How we deliver (carousel, like the arqqa.net Trust Signals section) */}
      <HowWeDeliver />

      {/* 05 — Industries */}
      <section className="relative -mt-px bg-gradient-to-b from-[#1650cc] to-navy py-24 text-white sm:py-32" id="industries">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <Reveal>
                <p className="text-base text-white/65">{industries.eyebrow}</p>
              </Reveal>
              <SplitHeading
                text={industries.headline}
                accent={industries.accent}
                className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="text-lg leading-relaxed text-white/75">{industries.text}</p>
            </Reveal>
          </div>

        </Container>

        {/* Auto-scrolling row of industry cards with previous / next arrows overlaid on the cards. */}
        <div className="mt-14">
          <IndustriesSlider items={industries.items} />
        </div>
      </section>

      {/* 06 — Sustainability: photo background with parallax */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy to-[#000f58] py-28 text-white sm:py-40" id="sustainability">
        <ParallaxBg strength={14} className="opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]">
          <Image
            src="/images/sustainability.webp"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        </ParallaxBg>
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <Reveal>
                <p className="text-base text-white/70">{sustainability.eyebrow}</p>
              </Reveal>
              <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                <SplitHeading as="span" text={sustainability.lines[0]} className="block text-white" />
                <SplitHeading
                  as="span"
                  text={sustainability.lines[1]}
                  delay={0.2}
                  gradient
                  className="block text-sky"
                />
              </h2>
            </div>
            <div>
              <ScrollWords
                text={sustainability.text}
                className="text-lg leading-relaxed text-white/90"
              />
              <Reveal className="mt-8">
                <ButtonLink href={sustainability.cta.href}>{sustainability.cta.label}</ButtonLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 07 — Partners */}
      <section className="bg-gradient-to-b from-[#000f58] to-deep py-24 text-white sm:py-32" id="partners">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <SplitHeading
                text={partners.headline}
                accent={partners.accent}
                className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
              />
            </div>
            <Reveal delay={0.15}>
              <p className="text-lg leading-relaxed text-white/75">{partners.text}</p>
              <div className="mt-8">
                <ButtonLink href={partners.cta.href}>
                  {partners.cta.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>

        {/* Partner logos (from raya-it.net/partners), two rows moving in opposite directions. */}
        <div className="mt-16 space-y-4">
          <Marquee duration={90}>
            <LogoCards logos={partnerLogos.filter((_, i) => i % 2 === 0)} />
          </Marquee>
          <Marquee duration={100} reverse>
            <LogoCards logos={partnerLogos.filter((_, i) => i % 2 === 1)} />
          </Marquee>
        </div>
      </section>
    </>
  );
}

// Home page: logos are shown as white silhouettes on the dark section (no cards). The white versions
// live in /images/partners/white/ - the Partners page keeps the original full-colour logos.
function LogoCards({ logos }: { logos: Partner[] }) {
  return (
    <>
      {logos.map((l) => (
        <div key={l.file} className="flex h-24 w-52 shrink-0 items-center justify-center px-6">
          <Image
            src={`/images/partners/white/${l.file}`}
            alt={l.name}
            width={l.w}
            height={l.h}
            unoptimized
            className="max-h-12 w-auto max-w-full object-contain opacity-90"
          />
        </div>
      ))}
    </>
  );
}
