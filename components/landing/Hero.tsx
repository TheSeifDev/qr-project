import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { ScanMeCard } from "@/components/qr/ScanMeCard";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { cn } from "@/lib/utils";
import { Arcs, Cloud, Sparkle } from "./Decor";
import { HeroMotion } from "./HeroMotion";
import { Ribbon } from "./Ribbon";

type HeroProps = {
  dict: Dictionary["hero"];
  qr: ReactNode;
};

export function Hero({ dict, qr }: HeroProps) {
  return (
    <HeroMotion className="relative isolate overflow-x-clip px-4 pb-40 sm:px-6 sm:pb-48">
      <Cloud className="-z-10 inset-s-[4%] top-6 w-24 sm:w-32" />
      <Cloud className="-z-10 inset-e-[6%] top-[42%] w-20 sm:w-28" />
      <Sparkle pulse className="absolute inset-e-[38%] top-2 -z-10 size-8 text-mint" />
      <Sparkle pulse className="absolute inset-s-[46%] bottom-36 -z-10 size-6 text-paper" />

      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-10 text-paper sm:px-10 sm:py-14">
          <Arcs className="-bottom-6 -inset-e-6 w-40 sm:w-56" />
          <Sparkle pulse className="absolute inset-e-8 top-8 size-7 text-pink sm:size-9" />

          <h1 className="relative text-[clamp(2.75rem,11vw,6.5rem)] leading-[0.95] font-black tracking-tight uppercase rtl:leading-[1.25] rtl:font-bold rtl:tracking-normal">
            {dict.headline.map((segment, index) => (
              <span key={segment.text}>
                {index > 0 && " "}
                <span
                  data-hero-item
                  className={cn(
                    "inline-block",
                    segment.style === "boxed" &&
                      "rounded-2xl border-4 border-paper px-[0.15em] tracking-tight",
                    segment.style === "accent" && "text-mint",
                  )}
                >
                  {segment.text}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-item className="relative mt-6 max-w-md text-base font-medium text-paper/85 sm:text-lg">
            {dict.subtitle}
          </p>

          <a
            data-hero-item
            href="#generator"
            className="relative mt-8 inline-flex -rotate-5 items-center gap-2 rounded-full border-3 border-ink bg-pink px-6 py-3 text-lg font-extrabold text-ink uppercase shadow-brutal-paper transition-transform hover:-rotate-2 rtl:font-bold"
          >
            {dict.explore}
            <ArrowDown aria-hidden="true" className="size-5" />
          </a>
        </div>

        <div data-hero-item className="mx-auto w-full max-w-sm rotate-3 lg:max-w-none">
          <ScanMeCard label={dict.scanMe}>{qr}</ScanMeCard>
        </div>
      </div>

      <Ribbon text={dict.ribbon} className="bottom-20 -rotate-6 sm:bottom-24" />
      <Ribbon text={dict.ribbon} reverse className="bottom-20 rotate-3 sm:bottom-24" />
    </HeroMotion>
  );
}
