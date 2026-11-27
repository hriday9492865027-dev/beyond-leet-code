import { NextRequest, NextResponse } from "next/server";
import { getUniqueViewCount, recordUniqueView } from "@/lib/db";

export async function GET() {
  try {
    const count = await getUniqueViewCount();
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: 0 }, { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { deviceId?: string };
    const deviceId = body.deviceId?.trim();
    if (!deviceId || deviceId.length < 8 || deviceId.length > 128) {
      return NextResponse.json({ error: "Invalid deviceId" }, { status: 400 });
    }
    const result = await recordUniqueView(deviceId);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ count: 0, counted: false }, { status: 200 });
  }
}
