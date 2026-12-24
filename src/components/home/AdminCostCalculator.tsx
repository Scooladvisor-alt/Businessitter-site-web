"use client";

import { useId, useState } from "react";
import { calculator } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

const NNBSP = "\u202f";

/** Groupe les milliers avec une espace fine insécable (identique serveur / navigateur). */
function formatNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
}

/**
 * « Combien vous coûte l'administratif ? » : le visiteur règle ses propres
 * chiffres (heures par semaine, valeur d'une heure) ; le résultat annuel en
 * découle. Aucun gain n'est promis : l'audit dira ce qui peut être automatisé.
 */
export function AdminCostCalculator({ id = "calcul" }: { id?: string }) {
  const [hours, setHours] = useState<number>(calculator.hours.initial);
  const [rate, setRate] = useState<number>(calculator.rate.initial);
  const fieldId = useId();
  const yearlyHours = hours * calculator.weeks;
  const yearlyValue = yearlyHours * rate;

  return (
    <section
      id={id}
      data-backdrop="section"
      aria-labelledby={`${id}-title`}
      className="relative py-20 md:py-32"
    >
      <div className="container-x">
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id={`${id}-title`}
            text={calculator.title}
            className="text-headline font-medium text-ivory"
          />
        </header>

        <Reveal className="mx-auto mt-14 max-w-4xl md:mt-20" y={40}>
          <div className="surface border-aube rounded-[var(--radius-stage)] p-6 sm:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:gap-10">
              <Slider
                id={`${fieldId}-hours`}
                label={calculator.hours.label}
                value={hours}
                display={`${hours}${NNBSP}h`}
                min={calculator.hours.min}
                max={calculator.hours.max}
                step={calculator.hours.step}
                onChange={setHours}
              />
              <Slider
                id={`${fieldId}-rate`}
                label={calculator.rate.label}
                value={rate}
                display={`${rate}${NNBSP}€`}
                min={calculator.rate.min}
                max={calculator.rate.max}
                step={calculator.rate.step}
                onChange={setRate}
              />
            </div>

            <div
              aria-live="polite"
              className="mt-10 grid gap-4 border-t border-white/[0.08] pt-8 text-center sm:grid-cols-2"
            >
              <p>
                <span className="block text-[clamp(2.4rem,1.8rem+2.4vw,3.6rem)] font-medium leading-none tracking-[-0.04em] text-ivory tabular-nums">
                  {formatNumber(yearlyHours)}
                  {NNBSP}h
                </span>
                <span className="mt-2 block text-[0.98rem] text-mist">
                  {calculator.hoursResult}
                </span>
              </p>
              <p>
                <span className="text-aube block text-[clamp(2.4rem,1.8rem+2.4vw,3.6rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">
                  {formatNumber(yearlyValue)}
                  {NNBSP}€
                </span>
                <span className="mt-2 block text-[0.98rem] text-mist">
                  {calculator.valueResult}
                </span>
              </p>
            </div>

            <p className="mx-auto mt-8 max-w-xl text-center text-[0.9rem] leading-relaxed text-dim">
              {calculator.note}
            </p>
            <div className="mt-7 flex justify-center">
              <ButtonLink href="#audit" size="lg" className="w-full sm:w-auto">
                {calculator.cta}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Slider({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[0.98rem] text-mist">
          {label}
        </label>
        <output
          htmlFor={id}
          className="text-[1.5rem] font-medium tracking-[-0.03em] text-ivory tabular-nums"
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-4 h-2 w-full cursor-pointer accent-aqua"
      />
    </div>
  );
}
