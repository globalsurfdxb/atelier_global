interface ArrowIconProps {
  direction?: "left" | "right";
  className?: string;
}

export default function ArrowIcon({ direction = "right", className = "" }: ArrowIconProps) {
  return (
    <svg
      className={`flex-none [transition:translate_0.6s_var(--ease),color_0.4s_var(--ease)] ${className}`}
      width="14"
      height="9"
      viewBox="0 0 16 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === "left" ? "M16 5H1.5M5.5 1l-4 4 4 4" : "M0 5h14.5M10.5 1l4 4-4 4"}
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}
