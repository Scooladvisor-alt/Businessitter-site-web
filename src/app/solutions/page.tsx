import type { Metadata } from "next";
import {
  ArrowUpRight,
  Check,
  LayoutDashboard,
  Phone,
  Plug,
  Repeat,
  Route,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { solutionsPage } from "@/content/pages";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { RichText } from "@/components/ui/RichText";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata({
  title: solutionsPage.meta.title,
  description: solutionsPage.meta.description,
  path: "/solutions",
});

const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  workflow: Workflow,
  phone: Phone,
  repeat: Repeat,
  plug: Plug,
  layout: LayoutDashboard,
  route: Route,
};

export default function SolutionsPage() {
  const page = solutionsPage;
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.domainsTitle,
    itemListElement: page.domains.map((domain, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: domain.title,
        description: domain.text,
        serviceType: domain.title,
        provider: { "@id": `${site.url}/#organisation` },
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={[breadcrumbJsonLd([{ name: "Solutions", path: "/solutions" }]), servicesJsonLd]}
      />
      <PageHero id="solutions" title={page.title} />

      <section
        data-backdrop="section"
        aria-labelledby="domaines-title"
        className="relative py-12 md:py-20"
      >
        <div className="container-x">
          <SplitHeading
            id="domaines-title"
            text={page.domainsTitle}
            className="mx-auto max-w-5xl text-center text-[clamp(2.2rem,1.1rem+3.6vw,4.4rem)] font-medium leading-[1.03] tracking-[-0.038em] text-ivory"
          />
          <ul className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
            {page.domains.map((domain, index) => {
              const Icon = ICONS[domain.icon] ?? Sparkles;
              return (
                <Reveal
                  as="li"
                  key={domain.title}
                  delay={(index % 3) * 0.06}
                  className={cn(
                    "surface group relative flex flex-col overflow-hidden rounded-[var(--radius-panel)] p-7 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-white/20",
                    (index === 0 || index === 6) && "lg:col-span-2",
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(134_230_218/0.12),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-ivory">
                    <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[1.3rem] font-medium leading-snug tracking-[-0.02em] text-ivory">
                    {domain.title}
                  </h3>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-mist">{domain.text}</p>
                  <p className="mt-7 text-[0.85rem] font-medium text-dim">{page.examplesLabel}</p>
                  <ul className="mt-4 space-y-2.5">
                    {domain.examples.map((example) => (
                      <li
                        key={example}
                        className="flex items-start gap-2.5 text-[0.93rem] text-ivory/90"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-aqua"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {example}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="surface border-aube relative mx-auto mt-6 flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-[var(--radius-panel)] p-7 text-center">
            <p className="max-w-3xl text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ivory">
              <RichText text={page.showcase.title} />
            </p>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <ButtonLink href="/#realisation" variant="secondary" size="sm" arrow={false}>
                SuperCalendar
              </ButtonLink>
              <ButtonLink href={site.superCalendarUrl} variant="ghost" size="sm" external>
                {page.showcase.link}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        data-backdrop="section"
        aria-labelledby="audience-title"
        className="relative py-16 md:py-24"
      >
        <div className="container-x">
          <SplitHeading
            id="audience-title"
            text={page.audienceTitle}
            className="mx-auto max-w-5xl text-center text-[clamp(2.2rem,1.1rem+3.6vw,4.4rem)] font-medium leading-[1.03] tracking-[-0.038em] text-ivory"
          />
          <div className="relative mt-12 md:mt-16">
            {/* Voile doux : les raisons restent lisibles au-dessus des particules. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-12 bg-[radial-gradient(ellipse_60%_65%_at_center,rgb(5_6_10/0.82),rgb(5_6_10/0.4)_60%,transparent)]"
            />
            <Reveal
              as="ul"
              stagger={0.08}
              className="relative mx-auto grid w-fit max-w-5xl gap-x-16 gap-y-6 sm:grid-cols-2 md:gap-y-8"
            >
              {page.reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ffc88f,#f6aaa8_35%,#bdb6f2_65%,#86e6da)] text-ink-950 shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_8px_26px_-10px_rgb(186_181_242/0.8)]">
                    <Check className="size-5" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  <span className="text-[clamp(1.08rem,1rem+0.35vw,1.3rem)] font-medium leading-snug tracking-[-0.02em] text-ivory">
                    {reason}
                  </span>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section
        data-backdrop="section"
        aria-labelledby="criteres-title"
        className="relative py-16 md:py-24"
      >
        <div className="container-x">
          <SplitHeading
            id="criteres-title"
            text={page.criteriaTitle}
            className="mx-auto max-w-5xl text-center text-[clamp(2.2rem,1.1rem+3.6vw,4.4rem)] font-medium leading-[1.03] tracking-[-0.038em] text-ivory"
          />
          <Reveal
            as="ol"
            stagger={0.08}
            className="mx-auto mt-12 grid max-w-6xl gap-px overflow-hidden rounded-[var(--radius-panel)] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
          >
            {page.criteria.map((criterion) => (
              <li key={criterion.title} className="bg-ink-950 p-7 text-center">
                <h3 className="text-[1.4rem] font-medium tracking-[-0.025em] text-ivory">
                  {criterion.title}
                </h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-mist">{criterion.text}</p>
              </li>
            ))}
          </Reveal>
          <p className="mt-8 text-center text-sm text-dim">
            <Link
              href="/approche"
              className="inline-flex items-center gap-1.5 underline decoration-white/20 underline-offset-4 hover:text-ivory"
            >
              {page.cta.secondary}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={page.cta.title}
        secondary={{ label: page.cta.secondary, href: "/approche" }}
      />
    </>
  );
}
