import { connectDB } from "@/lib/mongoose";
import { TUser } from "../user/user.validation";
import { User } from "../user/user.model";
import bcrypt from "bcryptjs";
import { signAccessToken } from "@/lib/jwt";
import { TLoginInput } from "./auth.validation";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type UserDTO = Omit<TUser, "password"> & { _id: string };

export async function register(input: TUser) {
  await connectDB();

  const email = input.email.toLowerCase().trim();
  const exists = await User.findOne({ email }).lean();
  if (exists) throw new HttpError(400, "email already exists");

  const passwordHash = await bcrypt.hash(input.password, 10);

  const {
    username,
    email: resEmail,
    role,
    _id,
    name,
  } = await User.create({
    name: input.name.trim(),
    email,
    password: passwordHash,
    role: input.role,
    username: input.username,
  });

  const token = await signAccessToken({
    userId: _id.toString(),
    role: role as "user" | "admin",
  });

  return {
    token,
    user: { username, email: resEmail, _id: _id.toString(), role, name },
  };
}

export async function login(loginInput: TLoginInput) {
  await connectDB();

  const { email, password } = loginInput;

  const user = await User.findOne({ email: email.toLowerCase() })
    .select("+password")
    .lean();

  if (!user) throw new HttpError(401, "Invalid Email or Password");

  const isUser = await bcrypt.compare(password, user.password);

  if (!isUser) throw new HttpError(401, "Invalid Email or Password");

  const { username, email: resEmail, _id, role, name } = user;

  const token = await signAccessToken({
    userId: _id.toString(),
    role,
  });

  return {
    token,
    user: { username, email: resEmail, _id: _id.toString(), role, name },
  };
}
