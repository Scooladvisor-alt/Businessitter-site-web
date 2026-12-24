import { Check } from "lucide-react";
import { audit } from "@/content/home";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { AuditForm } from "@/components/forms/AuditForm";

/**
 * Séquence 10 — Conversion : demande d'audit gratuit. Les engagements sont
 * rappelés au moment de la décision, juste au-dessus du formulaire.
 */
export function AuditSection({ sector }: { sector?: string } = {}) {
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

        <Reveal className="mx-auto mt-12 max-w-3xl md:mt-16" y={40}>
          <div className="surface border-aube relative rounded-[var(--radius-stage)] p-6 text-left sm:p-10">
            <AuditForm idPrefix="audit" sector={sector} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
