import { cn } from "@/lib/utils";

/** Uppercase text link with an underline that retracts on hover. */
export default function UnderlineLink({
  href,
  children,
  className,
  style,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <a
      href={href}
      style={style}
      className={cn(
        "relative inline-flex items-center gap-3 pb-2 text-[12px] font-semibold tracking-[0.2em] uppercase",
        "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:bg-current after:transition-transform after:duration-500 after:ease-smooth hover:after:scale-x-0",
        className,
      )}
    >
      {children}
    </a>
  );
}
