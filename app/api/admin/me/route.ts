import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  try {
    const secret = process.env.JWT_SECRET || "local-development-secret-change-me";
    const payload = jwt.verify(token, secret) as { email: string };
    return NextResponse.json({ email: payload.email });
  } catch {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
}
