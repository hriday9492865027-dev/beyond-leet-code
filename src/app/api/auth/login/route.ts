import { NextRequest, NextResponse } from "next/server";
import {
  DIRECT_ROLL_NUMBERS,
  SESSION_COOKIE_NAME,
  createSessionToken,
  getCommonPasskey,
} from "@/lib/auth";
import { recordUserLogin } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      rollNo?: string;
      passkey?: string;
    };
    const rawRoll = body.rollNo?.trim().toUpperCase() ?? "";
    if (!rawRoll || rawRoll.length < 3 || rawRoll.length > 32) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid roll number." },
        { status: 400 }
      );
    }

    const isDirect = DIRECT_ROLL_NUMBERS.has(rawRoll);

    if (!isDirect) {
      const submittedKey = body.passkey?.trim() ?? "";
      if (!submittedKey) {
        return NextResponse.json({
          ok: false,
          requiresPasskey: true,
          rollNo: rawRoll,
        });
      }
      if (submittedKey !== getCommonPasskey()) {
        return NextResponse.json(
          {
            ok: false,
            requiresPasskey: true,
            error: "Incorrect passkey. Please check and try again.",
          },
          { status: 401 }
        );
      }
    }

    await recordUserLogin(rawRoll, isDirect).catch(() => {});
    const token = await createSessionToken(rawRoll, isDirect);

    const res = NextResponse.json({
      ok: true,
      requiresPasskey: false,
      rollNo: rawRoll,
      isDirect,
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process login." },
      { status: 500 }
    );
  }
}
