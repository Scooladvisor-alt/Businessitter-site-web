"use client";

import { useRef } from "react";
import {
  CalendarSearch,
  Check,
  CheckCheck,
  Mail,
  MessageSquareText,
  Voicemail,
  type LucideIcon,
} from "lucide-react";
import { scenes } from "@/content/home";
import { cn } from "@/lib/cn";
import { Artboard } from "./SceneParts";
import { useSceneTimeline } from "./use-scene-timeline";

const copy = scenes.comms;

const CHANNELS: Record<string, LucideIcon> = {
  sms: MessageSquareText,
  mail: Mail,
  voice: Voicemail,
};

/**
 * Communications : les messages des clients arrivent (SMS, e-mail, vocal) ;
 * l'assistant consulte le planning et répond, envoie les documents demandés
 * et vous transmet ce qui demande votre intervention.
 */
export function CommsScene({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useSceneTimeline(ref, active, (tl, q) => {
    tl.fromTo(q("[data-inbox]"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5 }, 0)
      .fromTo(q("[data-thread]"), { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.5 }, 0.1)
      .fromTo(
        q("[data-message]"),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.2 },
        0.4,
      )
      .fromTo(
        q("[data-question]"),
        { opacity: 0, y: 10, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45 },
        1.2,
      )
      .fromTo(
        q("[data-tool]"),
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2.2)" },
        1.9,
      )
      .fromTo(
        q("[data-answer]"),
        { opacity: 0, clipPath: "inset(0 0 0 100%)" },
        { opacity: 1, clipPath: "inset(0 0 0 0%)", duration: 0.8, ease: "power2.out" },
        2.6,
      )
      .fromTo(q("[data-sent]"), { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35 }, 3.4)
      .fromTo(
        q("[data-message-status]"),
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.35, stagger: 0.35, ease: "back.out(2.4)" },
        3.8,
      )
      .to({}, { duration: 1.6 });
  });

  return (
    <div ref={ref} className="absolute inset-0">
      <Artboard>
        <div className="flex h-full items-center gap-4">
          <div data-inbox className="surface-raised w-[188px] shrink-0 rounded-2xl p-3.5">
            <p className="text-[11px] font-medium text-dim">{copy.inboxTitle}</p>
            <ul className="mt-3 space-y-2">
              {copy.messages.map((message, index) => {
                const Icon = CHANNELS[message.key] ?? MessageSquareText;
                const handedOver = message.key === "voice";
                return (
                  <li
                    key={message.key}
                    data-message
                    className={cn(
                      "rounded-xl border p-2.5",
                      index === 0
                        ? "border-aqua/30 bg-aqua/[0.06]"
                        : "border-white/8 bg-white/[0.03]",
                    )}
                  >
                    <p className="flex items-center gap-1.5 text-[10.5px] font-medium text-ivory">
                      <Icon className="size-3.5 text-mist" strokeWidth={1.9} aria-hidden="true" />
                      {message.channel}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-mist">{message.text}</p>
                    <span
                      data-message-status
                      className={cn(
                        "mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                        handedOver ? "bg-amber/12 text-amber" : "bg-aqua/12 text-aqua",
                      )}
                    >
                      <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                      {message.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div data-thread className="surface-raised flex-1 rounded-2xl p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-dim">
              <MessageSquareText className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
              {copy.threadTitle}
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <p
                data-question
                className="max-w-[90%] self-start rounded-2xl rounded-bl-md border border-white/8 bg-white/[0.05] px-3 py-2 text-[12px] leading-snug text-mist"
              >
                {copy.question}
              </p>
              <span
                data-tool
                className="inline-flex items-center gap-1.5 self-center rounded-full border border-amber/30 bg-amber/10 px-2.5 py-1 text-[10.5px] font-medium text-amber"
              >
                <CalendarSearch className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
                {copy.tool}
              </span>
              <p
                data-answer
                className="max-w-[90%] self-end rounded-2xl rounded-br-md border border-aqua/20 bg-aqua/10 px-3 py-2 text-[12px] leading-snug text-ivory"
              >
                {copy.answer}
              </p>
              <span
                data-sent
                className="inline-flex items-center gap-1 self-end text-[10.5px] font-medium text-aqua"
              >
                <CheckCheck className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                {copy.sent}
              </span>
            </div>
          </div>
        </div>
      </Artboard>
    </div>
  );
}
