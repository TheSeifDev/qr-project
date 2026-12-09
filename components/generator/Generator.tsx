"use client";

import { useState } from "react";
import { useQrCodeStyling } from "./useQrCodeStyling";
import { DownloadBar } from "./DownloadBar";
import type { PayloadType } from "@/lib/qr/payloads";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type GeneratorProps = {
  dict: Dictionary["generator"];
};

export function Generator({ dict }: GeneratorProps) {
  const [type, setType] = useState<PayloadType>("url");
  const [url, setUrl] = useState("");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const { qrRef, download } = useQrCodeStyling({ data: url, fgColor, bgColor });

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="mb-8 text-4xl font-black tracking-tight text-paper uppercase sm:text-5xl rtl:font-bold rtl:tracking-normal">
        {dict.title}
      </h2>
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2 border-b-2 border-ink pb-2">
            {(Object.keys(dict.types) as PayloadType[]).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-lg border-2 border-ink px-4 py-2 font-bold uppercase transition-colors ${
                  type === t ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/10"
                }`}
              >
                {dict.types[t]}
              </button>
            ))}
          </div>

          <div className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal">
            <div className="space-y-4">
              {type === "url" && (
                <div>
                  <label className="mb-2 block font-bold">{dict.fields.url}</label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal">
            <h3 className="mb-4 text-xl font-bold">{dict.style.title}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-bold">{dict.style.foreground}</label>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-12 w-full rounded-lg border-2 border-ink"
                />
              </div>
              <div>
                <label className="mb-2 block font-bold">{dict.style.background}</label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-12 w-full rounded-lg border-2 border-ink"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div ref={qrRef} className="rounded-3xl border-3 border-ink bg-orange p-8 shadow-brutal-lg">
            <div className="aspect-square bg-white" />
          </div>
          <DownloadBar dict={dict.download} onDownload={download} />
        </div>
      </div>
    </section>
  );
}
