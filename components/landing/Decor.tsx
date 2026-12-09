import { cn } from "@/lib/utils";

type DecorProps = { className?: string };

export function Cloud({ className }: DecorProps) {
  return (
    <svg
      data-cloud
      aria-hidden="true"
      viewBox="0 0 120 70"
      className={cn("pointer-events-none absolute text-ink", className)}
    >
      <path
        d="M28 62h66a22 22 0 0 0 1-44 28 28 0 0 0-52-6A20 20 0 0 0 16 30a18 18 0 0 0 12 32z"
        fill="white"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className, pulse = false }: DecorProps & { pulse?: boolean }) {
  return (
    <svg
      data-sparkle={pulse ? "" : undefined}
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("pointer-events-none", className)}
    >
      <path
        d="M12 1c1 6.5 4.5 10 11 11-6.5 1-10 4.5-11 11-1-6.5-4.5-10-11-11 6.5-1 10-4.5 11-11z"
        fill="currentColor"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arcs({ className }: DecorProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={cn("pointer-events-none absolute text-pink rtl:-scale-x-100", className)}
    >
      {[40, 80, 120, 160].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="14" />
      ))}
    </svg>
  );
}
