import { verifyJwt } from "@/lib/jwt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const token = (await cookies()).get("access_token")?.value;
  if (!token)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  try {
    const payload =await verifyJwt(token as string);

    return NextResponse.json({ me: payload }, { status: 200 });
  } catch  {
    return NextResponse.json(
      { message: "Invalid or Expired Token" },
      { status: 401 },
    );
  }
}
