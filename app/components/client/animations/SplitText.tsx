import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Heading whose letters rise into place one after another when `inView` is set.
 * Words never break mid-word.
 */
export default function SplitText({
  text,
  inView,
  as: Tag = "h2",
  className,
}: {
  text: string;
  inView: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  let k = 0;
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((word, wi, all) => (
        <span key={wi}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {[...word].map((ch) => {
              const i = k++;
              return (
                <span key={i} className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
                  <i
                    style={{ transitionDelay: `${i * 14}ms` } as CSSProperties}
                    className={cn(
                      "inline-block not-italic transition-transform duration-900 ease-smooth",
                      inView ? "translate-y-0" : "translate-y-[108%]",
                    )}
                  >
                    {ch}
                  </i>
                </span>
              );
            })}
          </span>
          {wi < all.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
