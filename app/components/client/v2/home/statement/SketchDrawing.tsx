import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Sketch } from "../../art/sketches";

/**
 * Line sketch that draws itself as the inherited `--d` custom property goes
 * 0 → 1. Each stroke starts at its own point (`--k`) in that range.
 */
export default function SketchDrawing({ sketch, className }: { sketch: Sketch; className?: string }) {
  return (
    <svg
      viewBox={sketch.viewBox}
      aria-hidden="true"
      className={cn(
        "block h-auto w-full overflow-visible",
        "[&_path]:fill-none [&_path]:stroke-[#3a3a3a] [&_path]:stroke-[1.2] [&_path]:[stroke-dasharray:1] [&_path]:[stroke-linecap:round] [&_path]:[stroke-linejoin:round] [&_path]:[vector-effect:non-scaling-stroke]",
        "[&_path]:[stroke-dashoffset:calc(1_-_clamp(0,(var(--d,0)_-_var(--k)*.7)*3.3,1))]",
        "[&_path[data-faint]]:stroke-[0.8] [&_path[data-faint]]:[stroke-opacity:.4]",
        className,
      )}
    >
      {sketch.paths.map((p, i) => (
        <path key={i} d={p.d} pathLength={1} data-faint={p.faint || undefined} style={{ "--k": p.k } as CSSProperties} />
      ))}
    </svg>
  );
}
