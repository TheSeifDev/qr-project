import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScanMeCardProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

const bracketBase = "pointer-events-none absolute size-8 border-ink";

export function ScanMeCard({ label, children, className }: ScanMeCardProps) {
  return (
    <figure
      className={cn(
        "relative rounded-[32px] border-3 border-ink bg-orange p-4 shadow-brutal-lg sm:p-5",
        className,
      )}
    >
      <div className="relative rounded-3xl border-3 border-ink bg-white p-5 sm:p-6">
        <span aria-hidden="true" className={cn(bracketBase, "inset-s-2 top-2 rounded-ss-xl border-s-4 border-t-4")} />
        <span aria-hidden="true" className={cn(bracketBase, "inset-e-2 top-2 rounded-se-xl border-e-4 border-t-4")} />
        <span aria-hidden="true" className={cn(bracketBase, "inset-s-2 bottom-2 rounded-es-xl border-s-4 border-b-4")} />
        <span aria-hidden="true" className={cn(bracketBase, "inset-e-2 bottom-2 rounded-ee-xl border-e-4 border-b-4")} />
        <div className="relative grid aspect-square place-items-center">{children}</div>
      </div>
      <figcaption className="mt-3 text-center text-2xl font-black uppercase tracking-tight text-ink sm:text-3xl rtl:font-bold rtl:tracking-normal">
        {label}
      </figcaption>
    </figure>
  );
}
