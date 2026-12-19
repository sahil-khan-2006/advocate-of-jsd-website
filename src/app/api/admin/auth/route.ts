import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getExpectedAdminPassword,
  isAdminAuthenticated,
  isUsingDefaultSandboxPassword,
} from "@/lib/auth";
import crypto from "crypto";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    sandboxHint: isUsingDefaultSandboxPassword() ? "JSDAdmin@2026" : null,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = String(body.password || "");
    const expected = getExpectedAdminPassword();

    const a = Buffer.from(password);
    const b = Buffer.from(expected);
    const valid =
      a.length === b.length && crypto.timingSafeEqual(a, b);

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid administrator password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
