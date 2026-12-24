import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { metiers, metiersPage } from "@/content/metiers";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata({
  title: metiersPage.meta.title,
  description: metiersPage.meta.description,
  path: "/metiers",
});

/** Les métiers accompagnés : une carte par page métier. */
export default function MetiersPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: metiersPage.breadcrumb, path: "/metiers" }])} />
      <PageHero id="metiers" title={metiersPage.title} />

      <section
        data-backdrop="section"
        aria-label={metiersPage.breadcrumb}
        className="relative pb-8"
      >
        <div className="container-x">
          <Reveal as="ul" stagger={0.08} className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
            {metiers.map((metier) => (
              <li key={metier.slug}>
                <Link
                  href={`/metiers/${metier.slug}`}
                  className="surface group/card flex h-full flex-col rounded-[var(--radius-panel)] p-7 transition-[border-color] duration-500 hover:border-white/25 sm:p-8"
                >
                  <h2 className="text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] font-medium tracking-[-0.035em] text-ivory">
                    {metier.name}
                  </h2>
                  <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-mist">
                    {metier.trades}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-medium text-aqua">
                    {metiersPage.cardCta}
                    <ArrowRight
                      className="size-4 transition-transform duration-500 ease-out-expo group-hover/card:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title={metiersPage.otherTitle} />
    </>
  );
}
