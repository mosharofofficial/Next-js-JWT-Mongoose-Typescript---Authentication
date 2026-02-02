import { SignJWT, jwtVerify } from "jose";

const secret = process.env.JWT_SECRET as string;
const expiresIn = (process.env.JWT_EXPIRES_IN as string) || "1w";
if (!secret) {
  throw new Error("JWT_SECRET is not defined in environment variables");
}

const key = new TextEncoder().encode(secret);

export type JwtPayload = {
  userId: string;
  role: "user" | "admin";
};

export async function signAccessToken(payload: JwtPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(key);
}

export async function verifyJwt(token: string) {
  const { payload } = await jwtVerify(token, key);

  return payload as JwtPayload & { iat: number; exp: number };
}
