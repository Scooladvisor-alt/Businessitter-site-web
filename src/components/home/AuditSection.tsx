import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { about, audit } from "@/content/home";
import { site } from "@/content/site";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { AuditForm } from "@/components/forms/AuditForm";

/** La photo du fondateur n'est affichée que si le fichier existe dans /public. */
const hasPhoto = existsSync(join(process.cwd(), "public", about.founder.photo));

/**
 * Séquence 10 — Conversion : demande d'audit gratuit. Au moment de la
 * décision, le visiteur voit les engagements, la personne qui lui répondra
 * et ce qui se passe après l'envoi.
 */
export function AuditSection() {
  const { founder } = audit;
  const phone = site.contact.phone;
  const email = site.contact.email;

  return (
    <section
      id="audit"
      data-backdrop="audit"
      aria-labelledby="audit-title"
      className="relative overflow-clip py-28 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[20%] h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_200_143/0.07),transparent)]"
      />
      <div className="container-x relative">
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id="audit-title"
            text={audit.title}
            className="text-headline font-medium text-ivory"
          />
          <Reveal
            as="ul"
            stagger={0.08}
            className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2.5 text-[clamp(1rem,0.95rem+0.25vw,1.15rem)] text-mist md:mt-10"
          >
            {audit.assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-aqua" strokeWidth={2.4} aria-hidden="true" />
                {item}
              </li>
            ))}
          </Reveal>
        </header>

        {/* Mobile : interlocuteur, formulaire, déroulé. Ordinateur : déroulé et
            interlocuteur à gauche, formulaire à droite. */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:mt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6">
          <Reveal className="order-3 lg:order-none lg:col-start-1 lg:row-start-1">
            <h3 className="text-[1.3rem] font-medium tracking-[-0.02em] text-ivory">
              {audit.stepsTitle}
            </h3>
            <ol className="mt-5 space-y-5">
              {audit.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[0.85rem] tabular-nums text-ivory">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-[1.02rem] font-medium leading-snug text-ivory">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-mist">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="order-1 lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="surface-raised rounded-[var(--radius-panel)] p-5 sm:p-6">
              <p className="text-[0.85rem] text-dim">{founder.label}</p>
              <div className="mt-3 flex items-center gap-4">
                <span className="relative flex size-16 shrink-0 overflow-hidden rounded-2xl">
                  {hasPhoto ? (
                    <Image
                      src={about.founder.photo}
                      alt={about.founder.photoAlt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <span
                      role="img"
                      aria-label={about.founder.photoAlt}
                      className="flex size-full items-center justify-center bg-[linear-gradient(150deg,#ffe3c8,#f6cfe0_45%,#d9d6f7_75%,#c8f1ec)]"
                    >
                      <span className="accent-serif text-[1.6rem] text-ink-950/80">AS</span>
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block text-[1.1rem] font-medium tracking-[-0.02em] text-ivory">
                    {founder.name}
                  </span>
                  <span className="mt-0.5 block text-[0.88rem] leading-snug text-dim">
                    {founder.role}
                  </span>
                </span>
              </div>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-mist">{founder.quote}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.95rem]">
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 font-medium text-ivory underline decoration-white/25 underline-offset-4 hover:decoration-aqua"
                  >
                    <Phone className="size-4 text-aqua" strokeWidth={1.9} aria-hidden="true" />
                    {`${founder.call}\u00a0: ${phone}`}
                  </a>
                ) : null}
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 text-mist underline decoration-white/25 underline-offset-4 hover:text-ivory hover:decoration-aqua"
                  >
                    <Mail className="size-4 text-aqua" strokeWidth={1.9} aria-hidden="true" />
                    {founder.write}
                  </a>
                ) : null}
                <Link
                  href="/a-propos"
                  className="inline-flex items-center gap-1.5 text-mist underline decoration-white/25 underline-offset-4 hover:text-ivory hover:decoration-aqua"
                >
                  {founder.more}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal
            className="order-2 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1"
            y={40}
          >
            <div className="surface border-aube relative rounded-[var(--radius-stage)] p-6 text-left sm:p-10">
              <AuditForm idPrefix="audit" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
