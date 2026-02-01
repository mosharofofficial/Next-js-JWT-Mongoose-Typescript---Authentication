import { handleLogin, TData } from "@/modules/auth/auth.controller";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const res = await handleLogin(body);
  if (res.status === 200 && (res.data as TData).token) {
    const { token, user } = res.data as TData;
    const response = NextResponse.json(user, { status: 200 });

    response.cookies.set("access_token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  }
  return NextResponse.json(res.data, { status: res.status });
}
