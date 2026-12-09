import { cn } from "@/lib/utils";
import { Sparkle } from "./Decor";

type RibbonProps = {
  text: string;
  reverse?: boolean;
  className?: string;
};

const REPEAT = 12;

export function Ribbon({ text, reverse = false, className }: RibbonProps) {
  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className={cn(
        "pointer-events-none absolute -inset-x-[10%] overflow-hidden border-y-3 border-ink bg-mint py-2",
        className,
      )}
    >
      <div data-marquee={reverse ? "reverse" : "forward"} className="flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: REPEAT }, (_, i) => (
              <span
                key={i}
                className="flex items-center gap-4 px-4 text-lg font-black uppercase whitespace-nowrap text-ink sm:text-xl"
              >
                {text}
                <Sparkle className="size-5 text-paper" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
