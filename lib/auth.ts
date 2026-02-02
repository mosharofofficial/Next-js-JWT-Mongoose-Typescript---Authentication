import { cookies } from "next/headers";
import { verifyJwt } from "./jwt";

export async function requireAuth() {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) throw new Error("UNAUTHORIZED");
  return await verifyJwt(token);
}
