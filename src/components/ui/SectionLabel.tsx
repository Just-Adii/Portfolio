import { cn } from "@/lib/utils";

type Props = { index: string; label: string; className?: string };

/** Editorial section index, e.g. "02 / Selected works". */
export function SectionLabel({ index, label, className }: Props) {
  return (
    <p className={cn("meta flex items-center gap-3 text-muted", className)}>
      <span className="tabular-nums text-ink">{index}</span>
      <span aria-hidden className="h-px w-6 bg-current opacity-60" />
      <span>{label}</span>
    </p>
  );
}
