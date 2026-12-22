"use client";

import { useRef } from "react";
import { Camera, ClipboardCheck, Mic, Receipt, Send } from "lucide-react";
import { scenes } from "@/content/home";
import { Artboard } from "./SceneParts";
import { useSceneTimeline } from "./use-scene-timeline";

const copy = scenes.report;
const PHOTOS = [
  "linear-gradient(140deg,#3a4151,#1a1e29)",
  "linear-gradient(140deg,#4a3f39,#1f1a17)",
  "linear-gradient(140deg,#2f4645,#151d1d)",
];

/**
 * Compte rendu d'intervention : le technicien dicte un message vocal et joint
 * ses photos ; le compte rendu est rédigé, envoyé au client, et la facture
 * attend votre validation.
 */
export function ReportScene({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useSceneTimeline(ref, active, (tl, q) => {
    tl.fromTo(q("[data-voice]"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5 }, 0)
      .fromTo(q("[data-doc]"), { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.5 }, 0.1)
      .fromTo(
        q("[data-transcript]"),
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power1.inOut" },
        0.6,
      )
      .fromTo(
        q("[data-photo]"),
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.4, stagger: 0.18, ease: "back.out(2)" },
        1.3,
      )
      .fromTo(
        q("[data-packet]"),
        { opacity: 0, x: 0 },
        { opacity: 1, x: 40, duration: 0.5, stagger: 0.3, ease: "power2.inOut" },
        1.8,
      )
      .to(q("[data-packet]"), { opacity: 0, duration: 0.2, stagger: 0.3 }, 2.2)
      .fromTo(
        q("[data-doc-field]"),
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.4 },
        2.2,
      )
      .fromTo(
        q("[data-doc-photo]"),
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.12 },
        3.4,
      )
      .fromTo(
        q("[data-sent]"),
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2.2)" },
        4.0,
      )
      .fromTo(q("[data-invoice]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, 4.5)
      .to({}, { duration: 1.6 });
  });

  return (
    <div ref={ref} className="absolute inset-0">
      <Artboard>
        <div className="flex h-full items-center gap-4">
          <div className="relative flex w-[186px] shrink-0 flex-col gap-3">
            <div data-voice className="surface-raised rounded-2xl p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-aqua/12 text-aqua">
                  <Mic className="size-4" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-ivory">{copy.voiceTitle}</p>
                  <p className="truncate text-[10.5px] text-dim">{copy.voiceFrom}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2.5">
                <span aria-hidden="true" className="flex h-5 flex-1 items-center gap-[3px]">
                  {[0.4, 0.8, 0.55, 1, 0.7, 0.45, 0.9, 0.6, 0.35, 0.75, 0.5, 0.85].map((h, i) => (
                    <span
                      key={i}
                      className="w-[3px] origin-center animate-[wave_1.1s_ease-in-out_infinite] rounded-full bg-aqua/70"
                      style={{ height: `${h * 100}%`, animationDelay: `${i * 0.09}s` }}
                    />
                  ))}
                </span>
                <span className="text-[10.5px] tabular-nums text-mist">{copy.duration}</span>
              </div>
              <p
                data-transcript
                className="mt-3 rounded-xl rounded-tl-md border border-white/8 bg-white/[0.05] px-3 py-2 text-[11.5px] leading-snug text-mist"
              >
                {copy.transcript}
              </p>
            </div>

            <div className="surface-raised rounded-2xl p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-dim">
                <Camera className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
                {copy.photos}
              </p>
              <div className="mt-2.5 flex gap-2">
                {PHOTOS.map((background, i) => (
                  <span
                    key={i}
                    data-photo
                    aria-hidden="true"
                    className="flex size-[46px] items-center justify-center rounded-lg border border-white/10 text-white/35"
                    style={{ backgroundImage: background }}
                  >
                    <Camera className="size-4" strokeWidth={1.6} />
                  </span>
                ))}
              </div>
            </div>

            {[0, 1].map((i) => (
              <span
                key={i}
                data-packet
                aria-hidden="true"
                className="absolute right-[-12px] size-2 rounded-full bg-aqua opacity-0 shadow-[0_0_12px_2px_rgb(134_230_218/0.6)]"
                style={{ top: i === 0 ? "34%" : "78%" }}
              />
            ))}
          </div>

          <div
            data-doc
            className="relative flex-1 rounded-2xl bg-ivory p-4 text-ink-950 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.02em]">
                <ClipboardCheck className="size-4" strokeWidth={2} aria-hidden="true" />
                {copy.documentTitle}
              </p>
              <span className="rounded-full border border-ink-950/15 px-2 py-0.5 text-[10px] font-medium text-ink-950/60">
                {copy.documentRef}
              </span>
            </div>
            <ul className="mt-3 space-y-2.5 border-t border-ink-950/10 pt-3">
              {copy.fields.map((field) => (
                <li key={field.label} data-doc-field>
                  <p className="text-[10px] text-ink-950/55">{field.label}</p>
                  <p className="text-[12px] font-medium">{field.value}</p>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-1.5 border-t border-ink-950/10 pt-3">
              {PHOTOS.map((background, i) => (
                <span
                  key={i}
                  data-doc-photo
                  aria-hidden="true"
                  className="block h-8 w-10 rounded-md"
                  style={{ backgroundImage: background }}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-col items-start gap-2">
              <span
                data-sent
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0f7d6f] px-2.5 py-1 text-[11px] font-semibold text-[#0f7d6f]"
              >
                <Send className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                {copy.sent}
              </span>
              <span
                data-invoice
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#b86a1e]/70 bg-[#fff3e3] px-2.5 py-1 text-[11px] font-semibold text-[#9a5a12]"
              >
                <Receipt className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                {copy.invoice}
              </span>
            </div>
          </div>
        </div>
      </Artboard>
    </div>
  );
}
