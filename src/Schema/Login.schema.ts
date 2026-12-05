import { z } from "zod";

/**
 * Validation rules for the login form.
 * Every message here is what the user sees under the field.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  // We only check that it's not empty here.
  // The API decides whether the password is correct.
  password: z.string().min(1, "Password is required"),

  // "Keep me signed in" checkbox
  rememberMe: z.boolean(),
});

/** TypeScript type generated from the schema (used by react-hook-form) */
export type LoginFormValues = z.infer<typeof loginSchema>;