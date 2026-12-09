import { NextResponse } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { createHash, timingSafeEqual } from "crypto";
import { db } from "@/lib/db";
import { qrCodes } from "@/lib/db/schema";

const createSchema = z.object({
  type: z.enum(["url", "text", "email", "phone", "sms", "wifi", "vcard"]),
  targetUrl: z.string().url(),
  config: z.record(z.string(), z.unknown()).default({}),
});

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function POST(request: Request) {
  const body = await request.json();
  const result = createSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { type, targetUrl, config } = result.data;
  const slug = nanoid(10);
  const manageToken = nanoid(32);
  const manageTokenHash = hashToken(manageToken);

  await db.insert(qrCodes).values({
    id: nanoid(),
    slug,
    type,
    targetUrl,
    config,
    manageTokenHash,
  });

  return NextResponse.json({
    slug,
    manageToken,
    shortUrl: `${process.env.NEXT_PUBLIC_APP_URL}/r/${slug}`,
  });
}
