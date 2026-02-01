import { z } from "zod";
import { userValidation } from "../user/user.validation";
import { HttpError, login, register, UserDTO } from "./auth.services";
import { loginValidation } from "./auth.validation";

export type TData = {
  token: string;
  user: UserDTO;
};

export type ApiError = { message: string; error?: unknown };

export type ControllerResult<T> = {
  status: number;
  data: T;
};

export async function handleAuthController<TSuccess>(
  controllerFunction: (
    body: unknown,
  ) => Promise<ControllerResult<TSuccess | ApiError>>,
  body: unknown,
) {
  try {
    return await controllerFunction(body);
  } catch (error: unknown) {
    if (error instanceof HttpError)
      return { status: error.status, data: { message: error.message } };
    console.log(error);

    return { status: 500, data: { message: "Internal Server Error" } };
  }
}

export async function handleRegister(body: unknown) {
  return await handleAuthController<TData>(async (body: unknown) => {
    const parsed = userValidation.safeParse(body);

    if (!parsed.success)
      return {
        status: 400,
        data: {
          message: "validation failed",
          error: z.flattenError(parsed.error),
        },
      };

    const result = await register(parsed.data);
    return { status: 201, data: result };
  }, body);
}

export async function handleLogin(body: unknown) {
  return await handleAuthController<TData>(async (body: unknown) => {
    const parsed = loginValidation.safeParse(body);

    if (!parsed.success)
      return {
        status: 400,
        data: {
          message: "validation failed",
          error: z.flattenError(parsed.error),
        },
      };

    const result = await login(parsed.data);
    return { status: 200, data: result };
  }, body);
}
