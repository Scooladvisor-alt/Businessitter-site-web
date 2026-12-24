import { Quote } from "lucide-react";
import { testimonials, testimonialsSection } from "@/content/testimonials";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Témoignages clients. N'affiche rien tant qu'aucun vrai témoignage n'a été
 * ajouté (src/content/testimonials.ts). Sur une page métier, les témoignages
 * de ce métier passent en premier.
 */
export function Testimonials({ metier }: { metier?: string }) {
  const items = [...testimonials]
    .filter((item) => !metier || !item.metier || item.metier === metier)
    .sort((a, b) => Number(b.metier === metier) - Number(a.metier === metier))
    .slice(0, 3);
  if (items.length === 0) return null;

  return (
    <section
      id="temoignages"
      data-backdrop="section"
      aria-labelledby="temoignages-title"
      className="relative py-20 md:py-32"
    >
      <div className="container-x">
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id="temoignages-title"
            text={testimonialsSection.title}
            className="text-headline font-medium text-ivory"
          />
        </header>
        <Reveal
          as="ul"
          stagger={0.1}
          className="mx-auto mt-14 grid max-w-6xl gap-4 md:mt-20 md:grid-cols-3"
        >
          {items.map((item) => (
            <li
              key={`${item.name}-${item.quote.slice(0, 20)}`}
              className="surface flex flex-col rounded-[var(--radius-panel)] p-7"
            >
              <Quote className="size-6 text-aqua" strokeWidth={1.6} aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-[1.08rem] leading-relaxed text-ivory">
                {`«\u202f${item.quote}\u202f»`}
              </blockquote>
              <p className="mt-6 text-[0.95rem] text-ivory">{item.name}</p>
              <p className="text-[0.9rem] text-dim">{item.role}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
