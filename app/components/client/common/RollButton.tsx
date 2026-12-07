import Link from "next/link";

interface RollButtonProps {
  text: string;
  link: string;
  variant?: "light" | "dark";
  btnClass?: string;
  ariaLabel?: string;
}

export default function RollButton({
  text,
  link,
  variant = "light",
  btnClass = "",
  ariaLabel,
}: RollButtonProps) {
  const className = `group inline-flex items-center h-9.5 px-3.5 rounded-[4px] text-label whitespace-nowrap cursor-pointer ${
    variant === "light" ? "bg-white text-primary" : "bg-primary text-white"
  } ${btnClass}`;
  const rollClass =
    "block flex-none h-3.5 leading-3.5 transition-transform duration-550 ease-design group-hover:-translate-y-full group-focus-visible:-translate-y-full";

  const label = (
    <span className="flex flex-col h-3.5 overflow-hidden">
      <span className={rollClass}>{text}</span>
      <span className={rollClass} aria-hidden="true">
        {text}
      </span>
    </span>
  );

  if (link.startsWith("#")) {
    return (
      <a href={link} aria-label={ariaLabel} className={className}>
        {label}
      </a>
    );
  }

  return (
    <Link href={link} aria-label={ariaLabel} className={className}>
      {label}
    </Link>
  );
}
