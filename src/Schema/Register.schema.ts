import { z } from "zod";

/**
 * Validation rules for the register form.
 * Every message here is what the user sees under the field.
 */
export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(25, "Name must be at most 25 characters"),

    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/\d/, "Password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Password must contain at least one symbol"),

    rePassword: z.string().min(1, "Please confirm your password"),

    // Egyptian mobile number (the Route API only accepts this format).
    // Want international numbers instead? Replace this regex.
    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .regex(
        /^01[0125][0-9]{8}$/,
        "Enter a valid Egyptian phone number (e.g. 01012345678)",
      ),

    terms: z.boolean().refine((value) => value === true, {
      message: "You must agree to the Terms of Service and Privacy Policy",
    }),
  })
  // Cross-field rule: both passwords must be identical
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

/** TypeScript type generated from the schema (used by react-hook-form) */
export type RegisterFormValues = z.infer<typeof registerSchema>;