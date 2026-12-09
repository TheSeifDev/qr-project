import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { qrCodes, scans } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const qr = await db.query.qrCodes.findFirst({
    where: eq(qrCodes.slug, slug),
  });

  if (!qr || !qr.isActive) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const device = getDeviceClass(request.headers.get("user-agent"));
  const country = request.headers.get("x-vercel-ip-country") || null;

  await db.insert(scans).values({
    id: nanoid(),
    qrId: qr.id,
    device,
    country,
  });

  return NextResponse.redirect(qr.targetUrl, 302);
}

function getDeviceClass(ua: string | null): "mobile" | "tablet" | "desktop" | "unknown" {
  if (!ua) return "unknown";
  if (/tablet|ipad/i.test(ua)) return "tablet";
  if (/mobile|android|iphone/i.test(ua)) return "mobile";
  return "desktop";
}
