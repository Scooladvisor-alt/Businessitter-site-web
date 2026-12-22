"use client";

import { useRef } from "react";
import { Bot, CalendarPlus, Check, MessageSquareText, PhoneIncoming } from "lucide-react";
import { scenes } from "@/content/home";
import { cn } from "@/lib/cn";
import { Artboard } from "./SceneParts";
import { useSceneTimeline } from "./use-scene-timeline";

const copy = scenes.phone;

export function PhoneScene({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useSceneTimeline(ref, active, (tl, q) => {
    tl.fromTo(q("[data-caller]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 0)
      .fromTo(q("[data-status-ring]"), { opacity: 1 }, { opacity: 0, duration: 0.3 }, 1.1)
      .fromTo(q("[data-status-live]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.2)
      .fromTo(
        q("[data-bubble]"),
        { opacity: 0, y: 12, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.95 },
        1.5,
      )
      // Après l'appel : le rendez-vous est ajouté à l'agenda, puis le SMS part.
      .fromTo(q("[data-result]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, 5.1)
      .fromTo(
        q("[data-action]"),
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.45, stagger: 1 },
        5.3,
      )
      .fromTo(
        q("[data-action-status]"),
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.4, stagger: 1, ease: "back.out(2.4)" },
        5.8,
      )
      .to({}, { duration: 1.6 });
  });

  return (
    <div ref={ref} className="absolute inset-0">
      <Artboard>
        <div className="flex h-full flex-col gap-3">
          <div data-caller className="surface-raised flex items-center gap-3 rounded-2xl p-3">
            <span className="relative flex size-10 items-center justify-center rounded-full bg-aqua/12 text-aqua">
              <span className="absolute inset-0 animate-ring rounded-full border border-aqua/40" />
              <PhoneIncoming className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="grid">
                <p data-status-ring className="text-[13px] font-medium text-ivory [grid-area:1/1]">
                  {copy.caller}
                </p>
                <p
                  data-status-live
                  className="flex items-center gap-1.5 text-[13px] font-medium text-aqua [grid-area:1/1]"
                >
                  <Bot className="size-3.5" aria-hidden="true" />
                  {copy.agent}
                </p>
              </div>
              <p className="text-[11px] tabular-nums text-dim">{copy.number}</p>
            </div>
            <span aria-hidden="true" className="flex h-6 items-end gap-[3px]">
              {[0.5, 0.9, 0.6, 1, 0.7, 0.4].map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] origin-bottom animate-[wave_1.1s_ease-in-out_infinite] rounded-full bg-aqua/70"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-1.5 px-1">
            {copy.transcript.map((line, i) => (
              <p
                key={i}
                data-bubble
                className={cn(
                  "max-w-[80%] rounded-2xl px-3.5 py-2 text-[12px] leading-snug",
                  line.from === "agent"
                    ? "self-end rounded-br-md border border-aqua/20 bg-aqua/10 text-ivory"
                    : "self-start rounded-bl-md border border-white/8 bg-white/[0.05] text-mist",
                )}
              >
                {line.text}
              </p>
            ))}
          </div>

          <div data-result className="surface-raised rounded-2xl px-3.5 py-1.5">
            <ul className="divide-y divide-white/[0.07]">
              {copy.actions.map((action) => {
                const agenda = action.key === "agenda";
                const Icon = agenda ? CalendarPlus : MessageSquareText;
                return (
                  <li key={action.key} data-action className="flex items-center gap-3 py-2">
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-xl",
                        agenda ? "bg-amber/12 text-amber" : "bg-sky/12 text-sky",
                      )}
                    >
                      <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-medium text-ivory">{action.tool}</p>
                      <p className="text-[11px] leading-snug text-mist">{action.detail}</p>
                    </div>
                    <span
                      data-action-status
                      className="flex shrink-0 items-center gap-1 rounded-full bg-aqua/12 px-2 py-1 text-[10.5px] font-medium leading-none text-aqua"
                    >
                      <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                      {action.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Artboard>
    </div>
  );
}
