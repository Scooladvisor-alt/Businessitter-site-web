import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BellRing,
  CalendarClock,
  Camera,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FileText,
  FolderOpen,
  MessagesSquare,
  PenLine,
  PhoneCall,
  Repeat,
  Route,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { getMetier, metiers, metiersPage, type UseCaseIcon } from "@/content/metiers";
import { cta, site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/pages/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { AdminCostCalculator } from "@/components/home/AdminCostCalculator";
import { SuperCalendarSection } from "@/components/home/SuperCalendarSection";
import { Testimonials } from "@/components/home/Testimonials";
import { AuditSection } from "@/components/home/AuditSection";

const ICONS: Record<UseCaseIcon, LucideIcon> = {
  phone: PhoneCall,
  file: FileText,
  bell: BellRing,
  camera: Camera,
  repeat: Repeat,
  route: Route,
  certificate: FileCheck2,
  calendar: CalendarClock,
  clipboard: ClipboardCheck,
  message: MessagesSquare,
  users: UsersRound,
  folder: FolderOpen,
  pen: PenLine,
};

const sectionTitle = "text-headline font-medium text-ivory";

export function generateStaticParams() {
  return metiers.map((metier) => ({ slug: metier.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/metiers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const metier = getMetier(slug);
  if (!metier) return {};
  return pageMetadata({
    title: metier.meta.title,
    description: metier.meta.description,
    path: `/metiers/${metier.slug}`,
  });
}

/** Page d'arrivée d'un métier : irritants, exemples concrets, preuve, questions, demande d'audit. */
export default async function MetierPage({ params }: PageProps<"/metiers/[slug]">) {
  const { slug } = await params;
  const metier = getMetier(slug);
  if (!metier) notFound();

  const path = `/metiers/${metier.slug}`;
  const jsonLd = [
    breadcrumbJsonLd([
      { name: metiersPage.breadcrumb, path: "/metiers" },
      { name: metier.name, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: metier.meta.title,
      description: metier.meta.description,
      serviceType: "Intégration de l'IA et automatisation administrative",
      audience: { "@type": "BusinessAudience", audienceType: metier.trades },
      areaServed: { "@type": "Country", name: "France" },
      provider: { "@id": `${site.url}/#organisation` },
      url: `${site.url}${path}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: metier.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero id={`metier-${metier.slug}`} title={metier.title} lead={metier.trades}>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <ButtonLink href="#audit" size="lg" className="w-full sm:w-auto">
            {cta.primary}
          </ButtonLink>
          <ButtonLink
            href="#exemples"
            variant="secondary"
            size="lg"
            arrow={false}
            className="w-full sm:w-auto"
          >
            {metiersPage.heroSecondary}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Le quotidien */}
      <section
        data-backdrop="section"
        aria-labelledby="quotidien-title"
        className="relative py-16 md:py-24"
      >
        <div className="container-x">
          <header className="mx-auto max-w-6xl text-center">
            <SplitHeading
              id="quotidien-title"
              text={metiersPage.painsTitle}
              className={sectionTitle}
            />
          </header>
          <Reveal
            as="ul"
            stagger={0.06}
            className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3 md:mt-16"
          >
            {metier.pains.map((pain) => (
              <li
                key={pain}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/85 py-3 pl-3.5 pr-5 text-[1rem] text-ivory/90"
              >
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ember" />
                {pain}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Les exemples concrets */}
      <section
        id="exemples"
        data-backdrop="section"
        aria-labelledby="exemples-title"
        className="relative py-16 md:py-24"
      >
        <div className="container-x">
          <header className="mx-auto max-w-6xl text-center">
            <SplitHeading
              id="exemples-title"
              text={metiersPage.useCasesTitle}
              className={sectionTitle}
            />
          </header>
          <Reveal
            as="ul"
            stagger={0.08}
            className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 md:mt-16"
          >
            {metier.useCases.map((useCase) => {
              const Icon = ICONS[useCase.icon];
              return (
                <li
                  key={useCase.title}
                  className="surface rounded-[var(--radius-panel)] p-6 sm:p-8"
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-aqua/25 bg-aqua/[0.08] text-aqua">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[1.35rem] font-medium leading-snug tracking-[-0.025em] text-ivory">
                    {useCase.title}
                  </h3>
                  <ol className="mt-4 space-y-2.5">
                    {useCase.steps.map((step, index) => (
                      <li key={step} className="flex items-center gap-3 text-[0.98rem] text-mist">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-[0.75rem] tabular-nums text-ivory">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      <AdminCostCalculator />
      <SuperCalendarSection />
      <Testimonials metier={metier.slug} />

      {/* Questions */}
      <section
        data-backdrop="section"
        aria-labelledby="metier-faq-title"
        className="relative py-16 md:py-24"
      >
        <div className="container-x">
          <header className="mx-auto max-w-6xl text-center">
            <SplitHeading
              id="metier-faq-title"
              text={metiersPage.faqTitle}
              className={sectionTitle}
            />
          </header>
          <Reveal className="mx-auto mt-12 max-w-3xl md:mt-16" stagger={0.05}>
            {metier.faq.map((item) => (
              <details
                key={item.question}
                className="surface-raised group mb-3 rounded-[1.4rem] px-5 py-1 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-4 text-[1.08rem] font-medium tracking-[-0.01em] text-ivory [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-mist transition-transform duration-500 ease-out-expo group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 pr-10 text-[0.98rem] leading-relaxed text-mist">{item.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <AuditSection sector={metier.sector} />
    </>
  );
}
