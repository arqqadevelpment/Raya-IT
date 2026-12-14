// "By the numbers": the key facts in their own section. Centred tag, one-line heading, intro and
// cards, on the light part of the page gradient.

import { Award, Building2, Users } from "lucide-react";
import { Counter, Reveal, SplitHeading } from "./motion";
import { Container } from "./ui";
import { discover, numbers } from "@/content/home";

// One thin line icon per key fact (keyed by the label in the content file).
const icons: Record<string, typeof Users> = {
  Customers: Users,
  "Qualified Experts": Award,
  Subsidiaries: Building2,
};

export default function FactsSection() {
  return (
    // Flat #eaf3fd is exactly where "Who we are" ends and Solutions starts, so there is no edge.
    <section id="numbers" className="relative bg-[#eaf3fd] pb-12 pt-8 sm:pb-16">
      <Container>
        <div className="text-center">
          <Reveal>
            <p className="text-xl uppercase text-ink/55">{numbers.eyebrow}</p>
          </Reveal>
          <SplitHeading
            text={numbers.headline}
            accent={numbers.accent}
            accentClassName="text-electric"
            className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl"
          />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-3xl text-balance text-lg leading-relaxed text-ink/70">{numbers.text}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
          <dl className="grid gap-4 sm:grid-cols-3">
            {discover.facts.map((f) => {
              const Icon = icons[f.label];
              return (
                <div
                  key={f.label}
                  className="flex flex-col items-center rounded-2xl border border-white/70 bg-white/60 p-5 text-center shadow-[0_10px_30px_-18px_rgba(0,23,128,0.35)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-electric/60 hover:shadow-[0_22px_40px_-16px_rgba(1,101,232,0.55)]"
                >
                  <Icon size={26} strokeWidth={1.6} className="text-electric" aria-hidden="true" />
                  <dd className="order-1 mt-5 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                    <Counter to={f.to} suffix={f.suffix} group={f.group} replay />
                  </dd>
                  <dt className="order-2 mt-2 text-sm text-ink/65">{f.label}</dt>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
