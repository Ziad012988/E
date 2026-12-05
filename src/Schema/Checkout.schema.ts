import { z } from "zod";

export const checkoutSchema = z.object({
  city: z.string().trim().min(2, "City is required"),
  details: z.string().trim().min(10, "Please enter your full street address"),
  phone: z
    .string()
    .trim()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;