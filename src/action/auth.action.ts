"use server";

import { LoginPayload, LoginResponse } from "@/types/login.type";
import { RegisterPayload, RegisterResponse } from "@/types/register.type";

export async function registerUser(
  payload: RegisterPayload,
): Promise<RegisterResponse> {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/auth/signup`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      data?.message ?? "Something went wrong. Please try again later.",
    );
  }

  return data as RegisterResponse;
}
// ===================================================
export async function loginUser(payload: LoginPayload): Promise<LoginResponse> {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message ?? "Unable to sign in. Please try again.");
  return data as LoginResponse;
}
