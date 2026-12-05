"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import {
  FaFacebook,
  FaEnvelope,
  FaLock,
  FaUsers,
  FaStar,
} from "react-icons/fa";
import { FiEye, FiEyeOff, FiLoader } from "react-icons/fi";

// shadcn/ui components (only the basic ones)
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoginFormValues, loginSchema } from "@/Schema/Login.schema";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";

// Project files

export default function LoginForm({ callbackUrl = "/" }: { callbackUrl?: string }) {
  const router = useRouter();

  /* ------------------------------------------------------------------ */
  /* 1) State                                                            */
  /* ------------------------------------------------------------------ */

  // Show / hide the password (the eye icon)
  const [showPassword, setShowPassword] = useState<boolean>(false);

  /* ------------------------------------------------------------------ */
  /* 2) Form setup (react-hook-form + zod)                               */
  /* ------------------------------------------------------------------ */

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onTouched", // validate a field after the user leaves it
  });

  /* ------------------------------------------------------------------ */
  /* 3) Submit handler (runs only when ALL fields are valid)             */
  /* ------------------------------------------------------------------ */

  async function onSubmit(values: LoginFormValues) {
    try {
      const payload = {
        email: values.email,
        password: values.password,
      };

      const result = await signIn("credentials", {
        ...payload,
        rememberMe: String(values.rememberMe),
        redirect: false,
        callbackUrl,
      });
      if (result?.error) {
        toast.error(result.error === "CredentialsSignin" ? "Incorrect email or password." : result.error);
        return;
      }
      toast.success("Signed in successfully. Redirecting...");
      router.push(callbackUrl);
      router.refresh();
    } catch (error) {
      toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      );
    }
  }

  /* ------------------------------------------------------------------ */
  /* 4) UI                                                               */
  /* ------------------------------------------------------------------ */

  return (
    <div className="w-full rounded-2xl bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.1)] sm:p-12">
      {/* Logo + title */}
      <header className="text-center">
        <p className="text-[28px] font-bold leading-none tracking-tight text-slate-800">
          <span className="text-green-600">Fresh</span>Cart
        </p>
        <h2 className="mt-5 text-2xl font-bold leading-tight text-slate-800">
          Welcome Back!
        </h2>
        <p className="mt-2 text-[15px] text-slate-600">
          Sign in to continue your fresh shopping experience
        </p>
      </header>

      {/* Social sign in (UI only - connect your auth provider here) */}
      <div className="mt-8 space-y-3">
        <Button
          type="button"
          variant="outline"
          className="h-13 w-full rounded-xl border-gray-200 bg-white text-[15px] font-medium text-slate-800 hover:bg-gray-50"
        >
          <FcGoogle size={20} />
          Continue with Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-13 w-full rounded-xl border-gray-200 bg-white text-[15px] font-medium text-slate-800 hover:bg-gray-50"
        >
          <FaFacebook size={20} className="text-[#1877f2]" />
          Continue with Facebook
        </Button>
      </div>

      {/* "or continue with email" divider */}
      <div className="mt-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs uppercase tracking-wide text-slate-500">
          or continue with email
        </span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7">
        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-slate-800">
            Email Address
          </Label>
          <div className="relative">
            <FaEnvelope
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              className="h-13 rounded-xl border-gray-200 bg-white pl-12 pr-4 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("email")}
            />
          </div>
          {errors.email ? (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          ) : null}
        </div>

        {/* Password */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="password"
              className="text-sm font-medium text-slate-800"
            >
              Password
            </Label>
            <Link
              href="/forget-password"
              className="text-sm text-green-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <FaLock
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              className="h-13 rounded-xl border-gray-200 bg-white pl-12 pr-12 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("password")}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-slate-600"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
          {errors.password ? (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          ) : null}
        </div>

        {/* Keep me signed in (Controller because Checkbox is a custom component) */}
        <div className="mt-5 flex items-center gap-2.5">
          <Controller
            control={control}
            name="rememberMe"
            render={({ field }) => (
              <Checkbox
                id="rememberMe"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                className="size-4 rounded-[3px] border-gray-400 data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600"
              />
            )}
          />
          <Label
            htmlFor="rememberMe"
            className="text-sm font-normal text-slate-700"
          >
            Keep me signed in
          </Label>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 h-13 w-full rounded-xl bg-green-600 text-base font-medium text-white shadow-[0_6px_16px_rgba(22,163,74,0.25)] hover:bg-green-700 disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <FiLoader size={18} className="animate-spin" />
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </Button>
      </form>

      {/* Create account link */}
      <div className="mt-8 border-t border-gray-100 pt-7 text-center text-[15px] text-slate-700">
        New to FreshCart?{" "}
        <Link
              href="/signup"
          className="font-medium text-green-600 hover:underline"
        >
          Create an account
        </Link>
      </div>

      {/* Trust badges */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <FaLock size={11} />
          SSL Secured
        </span>
        <span className="flex items-center gap-1.5">
          <FaUsers size={12} />
          50K+ Users
        </span>
        <span className="flex items-center gap-1.5">
          <FaStar size={12} />
          4.9 Rating
        </span>
      </div>
    </div>
  );
}
