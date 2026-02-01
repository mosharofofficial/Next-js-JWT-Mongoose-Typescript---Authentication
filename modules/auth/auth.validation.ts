import {z} from 'zod';


export const loginValidation = z.object({
    email: z.email("invalid email"),
    password: z.string("invalid password")
})

export type TLoginInput = z.infer<typeof loginValidation>