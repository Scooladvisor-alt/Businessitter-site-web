import { ChevronDown } from "lucide-react";
import { faq } from "@/content/home";
import { JsonLd } from "@/lib/seo";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Séquence 8 — Les questions. Les objections les plus fréquentes, levées
 * juste avant la demande d'audit ; réponses repliées pour garder la page légère.
 */
export function FaqSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section
      id="questions"
      data-backdrop="questions"
      aria-labelledby="questions-title"
      className="relative py-24 md:py-36"
    >
      <JsonLd data={faqJsonLd} />
      <div className="container-x">
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id="questions-title"
            text={faq.title}
            className="text-headline font-medium text-ivory"
          />
        </header>

        <Reveal className="mx-auto mt-14 max-w-3xl md:mt-20" stagger={0.05}>
          {faq.items.map((item) => (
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
  );
}
