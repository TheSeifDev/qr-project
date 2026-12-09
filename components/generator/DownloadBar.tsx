"use client";

import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type DownloadBarProps = {
  dict: Dictionary["generator"]["download"];
  onDownload: (format: "png" | "svg" | "webp") => void;
};

export function DownloadBar({ dict, onDownload }: DownloadBarProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onDownload("png")}
        className="flex-1 rounded-lg border-2 border-ink bg-ink px-4 py-3 font-bold uppercase text-paper shadow-brutal-sm transition-transform hover:-translate-y-0.5"
      >
        {dict.png}
      </button>
      <button
        onClick={() => onDownload("svg")}
        className="flex-1 rounded-lg border-2 border-ink bg-mint px-4 py-3 font-bold uppercase text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5"
      >
        {dict.svg}
      </button>
      <button
        onClick={() => onDownload("webp")}
        className="flex-1 rounded-lg border-2 border-ink bg-pink px-4 py-3 font-bold uppercase text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5"
      >
        {dict.webp}
      </button>
    </div>
  );
}
