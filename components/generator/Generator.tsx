"use client";

import { useState, useMemo } from "react";
import { useQrCodeStyling } from "./useQrCodeStyling";
import { DownloadBar } from "./DownloadBar";
import { buildPayload } from "@/lib/qr/payloads";
import type { PayloadType } from "@/lib/qr/payloads";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type GeneratorProps = {
  dict: Dictionary["generator"];
};

type FormData = {
  url: string;
  text: string;
  emailTo: string;
  emailSubject: string;
  emailBody: string;
  phone: string;
  smsBody: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: "WPA" | "WEP" | "nopass";
  wifiHidden: boolean;
  vcardFirstName: string;
  vcardLastName: string;
  vcardOrg: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardUrl: string;
  vcardNote: string;
};

const initialData: FormData = {
  url: "",
  text: "",
  emailTo: "",
  emailSubject: "",
  emailBody: "",
  phone: "",
  smsBody: "",
  wifiSsid: "",
  wifiPassword: "",
  wifiEncryption: "WPA",
  wifiHidden: false,
  vcardFirstName: "",
  vcardLastName: "",
  vcardOrg: "",
  vcardPhone: "",
  vcardEmail: "",
  vcardUrl: "",
  vcardNote: "",
};

export function Generator({ dict }: GeneratorProps) {
  const [type, setType] = useState<PayloadType>("url");
  const [data, setData] = useState<FormData>(initialData);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");

  const qrData = useMemo(() => {
    const result = buildPayload(type, getPayloadData(type, data), "M");
    return result.ok ? result.data : "https://example.com";
  }, [type, data]);

  const { qrRef, download } = useQrCodeStyling({ data: qrData, fgColor, bgColor });

  const updateField = (field: keyof FormData, value: string | boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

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
                <Field label={dict.fields.url}>
                  <input
                    type="url"
                    value={data.url}
                    onChange={(e) => updateField("url", e.target.value)}
                    placeholder="https://example.com"
                    className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                  />
                </Field>
              )}

              {type === "text" && (
                <Field label={dict.fields.text}>
                  <textarea
                    value={data.text}
                    onChange={(e) => updateField("text", e.target.value)}
                    placeholder="Enter your text"
                    rows={4}
                    className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                  />
                </Field>
              )}

              {type === "email" && (
                <>
                  <Field label={dict.fields.to}>
                    <input
                      type="email"
                      value={data.emailTo}
                      onChange={(e) => updateField("emailTo", e.target.value)}
                      placeholder="recipient@example.com"
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.subject}>
                    <input
                      type="text"
                      value={data.emailSubject}
                      onChange={(e) => updateField("emailSubject", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.body}>
                    <textarea
                      value={data.emailBody}
                      onChange={(e) => updateField("emailBody", e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                </>
              )}

              {type === "phone" && (
                <Field label={dict.fields.phone}>
                  <input
                    type="tel"
                    value={data.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+1234567890"
                    className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                  />
                </Field>
              )}

              {type === "sms" && (
                <>
                  <Field label={dict.fields.phone}>
                    <input
                      type="tel"
                      value={data.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="+1234567890"
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.body}>
                    <textarea
                      value={data.smsBody}
                      onChange={(e) => updateField("smsBody", e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                </>
              )}

              {type === "wifi" && (
                <>
                  <Field label={dict.fields.ssid}>
                    <input
                      type="text"
                      value={data.wifiSsid}
                      onChange={(e) => updateField("wifiSsid", e.target.value)}
                      placeholder="Network name"
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.password}>
                    <input
                      type="password"
                      value={data.wifiPassword}
                      onChange={(e) => updateField("wifiPassword", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.encryption}>
                    <select
                      value={data.wifiEncryption}
                      onChange={(e) => updateField("wifiEncryption", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    >
                      <option value="WPA">WPA/WPA2</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">None</option>
                    </select>
                  </Field>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={data.wifiHidden}
                      onChange={(e) => updateField("wifiHidden", e.target.checked)}
                      className="size-5 rounded border-2 border-ink"
                    />
                    <span className="font-bold">{dict.fields.hidden}</span>
                  </label>
                </>
              )}

              {type === "vcard" && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label={dict.fields.firstName}>
                      <input
                        type="text"
                        value={data.vcardFirstName}
                        onChange={(e) => updateField("vcardFirstName", e.target.value)}
                        className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                      />
                    </Field>
                    <Field label={dict.fields.lastName}>
                      <input
                        type="text"
                        value={data.vcardLastName}
                        onChange={(e) => updateField("vcardLastName", e.target.value)}
                        className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                      />
                    </Field>
                  </div>
                  <Field label={dict.fields.organization}>
                    <input
                      type="text"
                      value={data.vcardOrg}
                      onChange={(e) => updateField("vcardOrg", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.phone}>
                    <input
                      type="tel"
                      value={data.vcardPhone}
                      onChange={(e) => updateField("vcardPhone", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.to}>
                    <input
                      type="email"
                      value={data.vcardEmail}
                      onChange={(e) => updateField("vcardEmail", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.url}>
                    <input
                      type="url"
                      value={data.vcardUrl}
                      onChange={(e) => updateField("vcardUrl", e.target.value)}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                  <Field label={dict.fields.note}>
                    <textarea
                      value={data.vcardNote}
                      onChange={(e) => updateField("vcardNote", e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
                    />
                  </Field>
                </>
              )}
            </div>
          </div>

          <div className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal">
            <h3 className="mb-4 text-xl font-bold">{dict.style.title}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={dict.style.foreground}>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-12 w-full rounded-lg border-2 border-ink"
                />
              </Field>
              <Field label={dict.style.background}>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-12 w-full rounded-lg border-2 border-ink"
                />
              </Field>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border-3 border-ink bg-orange p-8 shadow-brutal-lg">
            <div ref={qrRef} className="flex aspect-square items-center justify-center" />
          </div>
          <DownloadBar dict={dict.download} onDownload={download} />
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block font-bold">{label}</label>
      {children}
    </div>
  );
}

function getPayloadData(type: PayloadType, data: FormData): unknown {
  switch (type) {
    case "url":
      return { url: data.url };
    case "text":
      return { text: data.text };
    case "email":
      return { to: data.emailTo, subject: data.emailSubject, body: data.emailBody };
    case "phone":
      return { phone: data.phone };
    case "sms":
      return { phone: data.phone, body: data.smsBody };
    case "wifi":
      return {
        ssid: data.wifiSsid,
        password: data.wifiPassword,
        encryption: data.wifiEncryption,
        hidden: data.wifiHidden,
      };
    case "vcard":
      return {
        firstName: data.vcardFirstName,
        lastName: data.vcardLastName,
        organization: data.vcardOrg,
        phone: data.vcardPhone,
        email: data.vcardEmail,
        url: data.vcardUrl,
        note: data.vcardNote,
      };
  }
}
