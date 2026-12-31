import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScheduleMeeting from "@/components/ScheduleMeeting";
import { Container, pageGradient } from "@/components/ui";
import { allPages, findPage } from "@/lib/site-map";

// Placeholder pages that already use the continuous page gradient (white to navy, into the footer blend). Their
// "Schedule a Meeting" is the footer call to action (see FooterCta), like the finished pages beside them.
const GRADIENT_PAGES = ["/solutions/digital-workplace/customer-experience"];

type Params = { slug: string[] };

export function generateStaticParams(): Params[] {
  return allPages.map((p) => ({ slug: p.path.slice(1).split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage(`/${slug.join("/")}`);
  return page ? { title: page.title } : {};
}

export default async function SitePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = findPage(`/${slug.join("/")}`);
  if (!page) notFound();

  const gradient = GRADIENT_PAGES.includes(page.path);
  const showSchedule =
    !gradient && (page.path.startsWith("/solutions") || page.path.startsWith("/services"));

  return (
    <>
      <PageHero title={page.title} eyebrow={page.groupTitle} trail={page.trail} />

      {page.sections.length > 0 && (
        <nav aria-label="On this page" className={`sticky top-[100px] z-30 border-b ${gradient ? "border-white/10 bg-navy/85 backdrop-blur-xl" : "border-mist bg-white"}`}>
          <Container className="flex gap-6 overflow-x-auto py-3 text-sm font-medium">
            {page.sections.map((s) => (
              <a key={s} href={`#${toId(s)}`} className={`whitespace-nowrap ${gradient ? "text-white/85 hover:text-white" : "text-navy hover:text-electric"}`}>
                {s}
              </a>
            ))}
          </Container>
        </nav>
      )}

      <section className={gradient ? `${pageGradient} pb-44` : undefined}>
      <Container className="py-16">
        {page.children.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-navy">Explore</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.children.map((c) => (
                <li key={c.path}>
                  <Link
                    href={c.path}
                    className="group flex h-full items-start justify-between gap-4 rounded-lg border border-mist p-6 transition-colors hover:border-electric"
                  >
                    <span className="font-semibold text-navy">{c.title}</span>
                    <ArrowUpRight
                      size={18}
                      className="mt-0.5 shrink-0 text-grey transition-colors group-hover:text-electric"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {page.sections.length > 0 ? (
          <div className="space-y-12">
            {page.sections.map((s) => (
              <section key={s} id={toId(s)} className="scroll-mt-48">
                <h2 className="text-2xl font-bold text-navy">{s}</h2>
                <Placeholder glass={gradient} />
              </section>
            ))}
          </div>
        ) : (
          page.children.length === 0 && <Placeholder />
        )}
      </Container>
      </section>

      {showSchedule && <ScheduleMeeting topic={page.title} />}
    </>
  );
}

const toId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Placeholder({ glass = false }: { glass?: boolean }) {
  return (
    <p className={`mt-4 rounded-lg border border-dashed p-6 text-sm ${glass ? "border-white bg-white/70 text-ink/75" : "border-grey/60 bg-surface text-ink/60"}`}>
      Content to be provided.
    </p>
  );
}
