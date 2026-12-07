import type { CSSProperties, Ref } from "react";
import { cn } from "@/lib/utils";
import type { HeroHotspot as HotspotData } from "../types";

/**
 * Pointer on the finished hero photograph: a pulsing dot, a leader line and a
 * label that fills terracotta on hover. Revealed when the hero sets
 * `data-show`; `--i` staggers the reveal.
 */
export default function HeroHotspot({
  data,
  index,
  ref,
}: {
  data: HotspotData;
  index: number;
  ref: Ref<HTMLAnchorElement>;
}) {
  const left = !!data.left;
  return (
    <a
      ref={ref}
      href={data.href}
      style={{ "--i": index } as CSSProperties}
      className="group/hs pointer-events-none absolute z-4 scale-40 opacity-0 [transition:opacity_.4s,scale_.7s_var(--ease-pop)] data-show:pointer-events-auto data-show:scale-100 data-show:opacity-100 data-show:[transition-delay:calc(var(--i)*.22s)]"
    >
      {/* Leader line */}
      <span
        className={cn(
          "absolute top-0 left-0 h-px w-[70px] origin-top-left scale-x-0 bg-white transition-[scale] delay-150 duration-600 ease-smooth",
          "group-data-show/hs:scale-x-100 group-data-show/hs:[transition-delay:calc(var(--i)*.22s+.2s)]",
          left ? "rotate-[-145deg]" : "-rotate-35",
        )}
      />
      {/* Dot with a one-off burst and a continuous pulse ring */}
      <span
        className={cn(
          "absolute -top-[9px] -left-[9px] size-[18px] rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,.35)]",
          "after:absolute after:-inset-2.5 after:animate-pulse-ring after:rounded-full after:border after:border-white/90",
          "group-data-show/hs:before:absolute group-data-show/hs:before:-inset-1 group-data-show/hs:before:animate-burst group-data-show/hs:before:rounded-full group-data-show/hs:before:bg-white/60 group-data-show/hs:before:[animation-delay:calc(var(--i)*.22s)]",
        )}
      />
      {/* Label */}
      <span
        className={cn(
          "caps absolute -top-15 flex items-center gap-2.5 overflow-hidden bg-white/94 px-3.5 py-2.5 whitespace-nowrap text-ink",
          "[clip-path:inset(0_100%_0_0)] transition-[clip-path,color] delay-350 duration-600 ease-smooth",
          "group-data-show/hs:[clip-path:inset(0_0_0_0)] group-data-show/hs:[transition-delay:calc(var(--i)*.22s+.45s),0s] group-data-show/hs:group-hover/hs:text-white group-data-show/hs:group-hover/hs:delay-150",
          "before:absolute before:inset-0 before:scale-x-0 before:bg-terra before:transition-transform before:duration-450 before:ease-smooth group-hover/hs:before:scale-x-100",
          left ? "right-14 before:origin-right" : "left-14 before:origin-left",
        )}
      >
        <b className="relative z-1 font-semibold">{data.label}</b>
        <em
          className={cn(
            "relative z-1 max-w-0 overflow-hidden font-normal tracking-[0.04em] normal-case not-italic text-soft",
            "transition-[max-width,color] duration-350 ease-smooth",
            "group-hover/hs:max-w-[220px] group-hover/hs:text-white group-hover/hs:delay-250 group-hover/hs:duration-500",
          )}
        >
          {data.detail}
        </em>
      </span>
    </a>
  );
}
