import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { about } from "@/content/home";
import { cn } from "@/lib/cn";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

/** La photo n'est affichée que si le fichier existe dans /public. */
const hasPhoto = existsSync(join(process.cwd(), "public", about.founder.photo));

/**
 * À propos — le nom (le jeu de mots « sitter »), puis la personne derrière
 * Businessitter : un texte court à gauche, le portrait à droite.
 */
export function AboutSection() {
  const { name, founder } = about;
  return (
    <section
      id="a-propos"
      data-backdrop="apropos"
      aria-labelledby="a-propos-title"
      className="relative pb-16 pt-[calc(var(--header-height)+4rem)] md:pb-24 md:pt-[calc(var(--header-height)+6rem)]"
    >
      <div className="container-x">
        {/* 1. Le nom */}
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id="a-propos-title"
            as="h1"
            text={name.title}
            className="text-headline font-medium text-ivory"
          />
        </header>
        {/* Trois phrases, sans cadre : une montée typographique jusqu'à la chute. */}
        <Reveal
          as="ul"
          stagger={0.14}
          className="relative mx-auto mt-14 flex max-w-5xl flex-col items-center gap-5 text-center md:mt-20 md:gap-7"
        >
          {name.pairs.map((pair, index) => {
            const last = index === name.pairs.length - 1;
            return (
              <li
                key={pair.word}
                className={cn(
                  "relative text-balance font-medium leading-[1.1]",
                  last
                    ? "isolate mt-4 text-[clamp(2.1rem,1.2rem+3.4vw,4.4rem)] tracking-[-0.04em] text-ivory md:mt-6"
                    : "text-[clamp(1.35rem,1rem+1.5vw,2.3rem)] tracking-[-0.03em]",
                  index === 0 && "text-dim",
                  index === 1 && "text-mist",
                )}
              >
                {last ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[220%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_190_150/0.14),rgb(186_181_242/0.07)_55%,transparent)]"
                  />
                ) : null}
                <span className={last ? "font-semibold" : "text-ivory/90"}>
                  <RichText text={pair.word} />
                </span>{" "}
                <span className={last ? "text-ivory/85" : undefined}>{pair.text}</span>
              </li>
            );
          })}
        </Reveal>

        {/* 2. Le fondateur */}
        <div className="mx-auto mt-24 grid max-w-6xl items-center gap-12 md:mt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <SplitHeading
              text={founder.title}
              className="text-[clamp(2rem,1.1rem+3.2vw,4rem)] font-medium leading-[1.04] tracking-[-0.038em] text-ivory"
            />
            <Reveal className="mx-auto mt-8 max-w-xl space-y-5 lg:mx-0" delay={0.1}>
              {founder.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lead text-mist">
                  {paragraph}
                </p>
              ))}
              <p className="pt-2 text-[1.05rem] text-ivory">
                <span className="accent-serif text-aube text-[1.5rem]">{founder.signature}</span>
                <span className="mt-1 block text-[0.95rem] text-dim">{founder.role}</span>
              </p>
            </Reveal>
          </div>

          <Reveal className="mx-auto w-full max-w-sm lg:max-w-none" y={40}>
            <div className="glass-light relative aspect-[4/5] overflow-hidden rounded-[2rem] p-2">
              {hasPhoto ? (
                <Image
                  src={founder.photo}
                  alt={founder.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="rounded-[1.6rem] object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={founder.photoAlt}
                  className="flex h-full w-full items-center justify-center rounded-[1.6rem] bg-[linear-gradient(150deg,#ffe3c8,#f6cfe0_45%,#d9d6f7_75%,#c8f1ec)]"
                >
                  <span className="accent-serif text-[5rem] text-ink-950/80">AS</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
