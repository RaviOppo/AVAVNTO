import { NextRequest, NextResponse } from "next/server";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/wit_users?username=eq.${username}&password=eq.${password}&select=*`,
    {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  const users = await res.json();

  if (!res.ok || !users.length) {
    return NextResponse.json({ error: "Username atau password salah" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set("auth-token", "logged-in", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  return response;
}