import * as z from "zod";

export const AuthShema = z.object({
  emailAddress: z.email("Invalid email address"),
  password: z
    .string()
    .min(8, { message: "Password should have minimum length of 8" })
    .max(15, { message: "Password is too long" }),
});

export type AuthData = z.infer<typeof AuthShema>;
