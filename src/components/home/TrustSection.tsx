import {
  Check,
  ChevronRight,
  Eye,
  Fingerprint,
  Scale,
  ShieldCheck,
  UserCheck,
  UserRoundX,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { trust } from "@/content/home";
import { cn } from "@/lib/cn";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

const ICONS: LucideIcon[] = [Fingerprint, Scale, UserCheck, Eye];

/** Une personne face à vos données : accès autorisé ou refusé. */
function Access({ allowed }: { allowed: boolean }) {
  const { vault } = trust;
  const Icon = allowed ? UsersRound : UserRoundX;
  const Mark = allowed ? Check : X;
  return (
    <div className="flex flex-col items-center text-center">
      <span
        className={cn(
          "relative flex size-16 items-center justify-center rounded-full border bg-ink-900",
          allowed ? "border-aqua/40 text-aqua" : "border-ember/40 text-ember",
        )}
      >
        <Icon className="size-6" strokeWidth={1.7} />
        <span
          className={cn(
            "absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full text-ink-950 ring-4 ring-ink-950",
            allowed ? "bg-aqua" : "bg-ember",
          )}
        >
          <Mark className="size-3.5" strokeWidth={3} />
        </span>
      </span>
      <p className="mt-4 text-balance text-[1rem] leading-snug text-ivory">
        {allowed ? vault.allowed : vault.blocked}
      </p>
      <p className={cn("mt-1 text-[0.9rem]", allowed ? "text-aqua" : "text-ember")}>
        {allowed ? vault.allowedStatus : vault.blockedStatus}
      </p>
    </div>
  );
}

/**
 * Séquence 7 — Confiance. Une image simple : vos données au centre, accessibles
 * à vous et à votre équipe, refusées à toute autre personne ; puis les quatre
 * engagements, chacun expliqué en une phrase.
 */
export function TrustSection() {
  const { vault } = trust;
  return (
    <section
      id="confiance"
      data-backdrop="confiance"
      aria-labelledby="confiance-title"
      className="relative overflow-clip py-24 md:py-36"
    >
      <div className="container-x relative">
        <header className="mx-auto max-w-6xl text-center">
          <SplitHeading
            id="confiance-title"
            text={trust.title}
            className="text-headline font-medium text-ivory"
          />
        </header>

        <p className="sr-only">{trust.description}</p>
        <div aria-hidden="true">
          <Reveal
            stagger={0.15}
            className="mx-auto mt-24 grid max-w-5xl grid-cols-2 items-center gap-x-4 gap-y-12 md:mt-28 md:grid-cols-[1fr_auto_1fr] md:gap-0"
          >
            {/* Accès autorisé : le lien va jusqu'aux données. */}
            <div className="order-2 flex items-center justify-center md:order-1 md:justify-end">
              <Access allowed />
              <span className="ml-5 hidden items-center md:flex lg:ml-6">
                <span className="h-px w-14 bg-[linear-gradient(90deg,rgb(132_228_217/0.1),rgb(132_228_217/0.75))] lg:w-24" />
                <ChevronRight className="-ml-1.5 size-4 text-aqua" strokeWidth={2.2} />
              </span>
            </div>

            {/* Vos données, au centre. */}
            <div className="relative isolate order-1 col-span-2 mx-auto w-full max-w-[23rem] md:order-2 md:col-span-1 md:w-[23rem]">
              <div className="pointer-events-none absolute inset-[-30%] -z-10 bg-[radial-gradient(closest-side,rgb(134_230_218/0.13),transparent)]" />
              <div className="surface border-aube relative rounded-[2rem] px-6 pb-8 pt-14 text-center sm:px-8">
                <span className="glass-light absolute left-1/2 top-0 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl">
                  <ShieldCheck className="size-7 text-ink-950" strokeWidth={1.8} />
                </span>
                <p className="text-[1.6rem] font-medium tracking-[-0.03em] text-ivory">
                  {vault.title}
                </p>
                <ul className="mt-5 flex flex-wrap justify-center gap-2">
                  {vault.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[0.88rem] text-mist"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accès refusé : le lien s'arrête au bord. */}
            <div className="order-3 flex items-center justify-center md:justify-start">
              <span className="mr-5 hidden items-center md:flex lg:mr-6">
                <span className="flex size-6 items-center justify-center rounded-full border border-ember/50 bg-ink-950 text-ember">
                  <X className="size-3.5" strokeWidth={2.6} />
                </span>
                <span className="ml-2 h-px w-12 border-t border-dashed border-ember/55 lg:w-20" />
              </span>
              <Access allowed={false} />
            </div>
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger={0.1}
          className="mx-auto mt-20 grid max-w-6xl gap-4 sm:grid-cols-2 md:mt-28 lg:grid-cols-4"
        >
          {trust.items.map((item, i) => {
            const Icon = ICONS[i] ?? Eye;
            return (
              <li
                key={item.key}
                className="surface group/card flex flex-col items-center rounded-[var(--radius-panel)] p-6 text-center transition-[border-color] duration-500 ease-out-expo hover:border-white/20 sm:p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-ivory transition-colors duration-500 group-hover/card:border-aqua/40 group-hover/card:text-aqua">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[1.25rem] font-medium tracking-[-0.02em] text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-[16rem] text-[0.98rem] leading-relaxed text-mist">
                  {item.text}
                </p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
