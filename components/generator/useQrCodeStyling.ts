"use client";

import { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";

type UseQrCodeStylingOptions = {
  data?: string;
  fgColor?: string;
  bgColor?: string;
};

export function useQrCodeStyling(options: UseQrCodeStylingOptions = {}) {
  const qrRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    if (!qrRef.current) return;

    // Clear previous QR
    qrRef.current.innerHTML = "";

    const qr = new QRCodeStyling({
      width: 300,
      height: 300,
      type: "svg",
      data: options.data || "https://example.com",
      dotsOptions: { color: options.fgColor || "#000000", type: "rounded" },
      backgroundOptions: { color: options.bgColor || "#ffffff" },
    });

    qr.append(qrRef.current);
    instanceRef.current = qr;

    return () => {
      qrRef.current?.querySelector("svg")?.remove();
    };
  }, [options.data, options.fgColor, options.bgColor]);

  const download = (format: "png" | "svg" | "webp") => {
    instanceRef.current?.download({ name: "qr-code", extension: format });
  };

  return { qrRef, download };
}
