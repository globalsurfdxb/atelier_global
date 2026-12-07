import { cn } from "@/lib/utils";

/** Small uppercase label above a section heading. */
export default function SectionLabel({ title, className }: { title: string; className?: string }) {
  return <div className={cn("eyebrow text-terra-dark", className)}>{title}</div>;
}
