import { Check } from "lucide-react";
import { audiences } from "@/content/home";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { AuditSizeLink } from "./AuditSizeLink";

/**
 * Séquence 2 — Pour qui. Juste après l'ouverture, chaque visiteur se
 * reconnaît : artisan, PME ou ETI du terrain, avec ses irritants et ce qui
 * change pour lui. Le bouton pré-sélectionne sa taille dans la demande d'audit.
 */
export function AudienceSection() {
  return (
    <section
      id="pour-qui"
      data-backdrop="pourqui"
      aria-labelledby="pour-qui-title"
      className="relative py-24 md:py-36"
    >
      <div className="container-x">
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id="pour-qui-title"
            text={audiences.title}
            className="text-headline font-medium text-ivory"
          />
        </header>

        <Reveal
          as="ul"
          stagger={0.1}
          className="mx-auto mt-14 grid max-w-6xl gap-4 md:mt-20 lg:grid-cols-3 lg:gap-5"
        >
          {audiences.items.map((item) => (
            <li
              key={item.key}
              className="surface border-aube flex flex-col items-center rounded-[var(--radius-stage)] px-6 pb-8 pt-10 text-center sm:px-9"
            >
              <h3 className="text-[clamp(2.2rem,1.7rem+1.6vw,3.2rem)] font-medium leading-none tracking-[-0.045em] text-ivory">
                {item.name}
              </h3>
              <p className="mt-4 max-w-[19rem] text-balance text-[1.08rem] leading-snug text-mist">
                {item.pain}
              </p>
              <ul className="mx-auto mt-8 w-fit max-w-full space-y-3 text-left">
                {item.gains.map((gain) => (
                  <li key={gain} className="flex items-start gap-3 text-[1rem] leading-snug">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-aqua/15 text-aqua">
                      <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span className="text-ivory/90">{gain}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto w-full pt-9 sm:w-auto">
                <AuditSizeLink size={item.key} className="w-full sm:w-auto">
                  {audiences.cta}
                </AuditSizeLink>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
