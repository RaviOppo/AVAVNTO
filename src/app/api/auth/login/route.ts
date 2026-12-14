import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();

  const { data: user, error } = await supabase
    .from("wit_users")
    .select("*")
    .eq("username", username)
    .eq("password", password)
    .single();

  if (error || !user) {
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