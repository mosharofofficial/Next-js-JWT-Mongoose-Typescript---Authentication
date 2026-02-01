import { z } from "zod";

export const userValidation = z.object({
username: z.string().min(6, "username must be alteast 6 characters long"),
  name: z.string().min(2, "name must be at least 2 characters long"),
  email: z.email("invalid email address"),
  password: z.string().min(6, "password must be at least 6 characters long"),
  role: z.enum(["user", "admin"]),
});

export type TUser = z.infer<typeof userValidation>;