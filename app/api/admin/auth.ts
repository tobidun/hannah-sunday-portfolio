import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) return false;

  try {
    const secret = process.env.JWT_SECRET || "local-development-secret-change-me";
    jwt.verify(token, secret);
    return true;
  } catch {
    return false;
  }
}
