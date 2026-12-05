"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaUserPlus } from "react-icons/fa";
import { FiLoader } from "react-icons/fi";

// shadcn/ui components (only the basic ones - no "form" / "field" needed)
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Project files
import { registerUser } from "@/action/auth.action";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/Schema/Register.schema";
import { getPasswordStrength } from "@/Schema/PasswordStrength";
import toast from "react-hot-toast";


export default function RegisterForm() {
  const router = useRouter();

  /* ------------------------------------------------------------------ */
  /* 1) State                                                            */
  /* ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------ */
  /* 2) Form setup (react-hook-form + zod)                               */
  /* ------------------------------------------------------------------ */

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    mode: "onTouched", // validate a field after the user leaves it
  });

  // Re-calculated on every keystroke in the password field
  const passwordStrength = getPasswordStrength(watch("password"));

  /* ------------------------------------------------------------------ */
  /* 3) Submit handler (runs only when ALL fields are valid)             */
  /* ------------------------------------------------------------------ */

  async function onSubmit(values: RegisterFormValues) {
    try {
      // "terms" is only for the UI, the API doesn't need it
      await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
        rePassword: values.rePassword,
        phone: values.phone,
      });

      toast.success("Account created successfully! Redirecting to sign in...");
      reset();

      setTimeout(() => router.push("/login"), 1200);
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
    <div className="w-full rounded-xl bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.08)]">
      {/* Title */}
      <header className="text-center">
        <h2 className="text-[28px] font-semibold leading-tight text-slate-700">
          Create Your Account
        </h2>
        <p className="mt-2 text-[15px] text-slate-600">
          Start your fresh journey with us today
        </p>
      </header>

      {/* Social sign up (UI only - connect your auth provider here) */}
      <div className="mt-10 grid grid-cols-2 gap-2.5">
        <Button
          type="button"
          variant="outline"
          className="h-10.5 rounded-md border-gray-300 bg-white text-[15px] font-medium text-slate-700 hover:bg-gray-50"
        >
          <FcGoogle size={18} />
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-10.5 rounded-md border-gray-300 bg-white text-[15px] font-medium text-slate-700 hover:bg-gray-50"
        >
          <FaFacebook size={18} className="text-[#1877f2]" />
          Facebook
        </Button>
      </div>

      {/* "or" divider */}
      <div className="mt-5 flex items-center gap-4">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-[15px] text-slate-600">or</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4">
        <div className="space-y-7">
          {/* Name */}
          <div className="space-y-2">
            <Label
              htmlFor="name"
              className="text-[15px] font-normal text-slate-700"
            >
              Name<span className="text-gray-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Ali"
              autoComplete="name"
              aria-invalid={!!errors.name}
              className="h-10.5 rounded-md border-gray-300 bg-white px-3 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("name")}
            />
            {errors.name ? (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            ) : null}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-[15px] font-normal text-slate-700"
            >
              Email<span className="text-gray-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="ali@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              className="h-10.5 rounded-md border-gray-300 bg-white px-3 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("email")}
            />
            {errors.email ? (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            ) : null}
          </div>

          {/* Password + strength bar */}
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-[15px] font-normal text-slate-700"
            >
              Password<span className="text-gray-500">*</span>
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="create a strong password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              className="h-10.5 rounded-md border-gray-300 bg-white px-3 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("password")}
            />

            {/* Strength bar */}
            <div className="flex items-center gap-3 pt-1">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${passwordStrength.barColor}`}
                  style={{ width: `${passwordStrength.percent}%` }}
                />
              </div>
              <span className="text-[13px] text-slate-600">
                {passwordStrength.label}
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Must be at least 8 characters with numbers and symbols
            </p>

            {errors.password ? (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            ) : null}
          </div>

          {/* Confirm password */}
          <div className="space-y-2">
            <Label
              htmlFor="rePassword"
              className="text-[15px] font-normal text-slate-700"
            >
              Confirm Password<span className="text-gray-500">*</span>
            </Label>
            <Input
              id="rePassword"
              type="password"
              placeholder="confirm your password"
              autoComplete="new-password"
              aria-invalid={!!errors.rePassword}
              className="h-10.5 rounded-md border-gray-300 bg-white px-3 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("rePassword")}
            />
            {errors.rePassword ? (
              <p className="text-sm text-red-500">
                {errors.rePassword.message}
              </p>
            ) : null}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label
              htmlFor="phone"
              className="text-[15px] font-normal text-slate-700"
            >
              Phone Number<span className="text-gray-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 234 567 8900"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              className="h-10.5 rounded-md border-gray-300 bg-white px-3 text-[15px] placeholder:text-gray-400 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              {...register("phone")}
            />
            {errors.phone ? (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            ) : null}
          </div>
        </div>

        {/* Terms checkbox (Controller because Checkbox is a custom component) */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center gap-2.5">
            <Controller
              control={control}
              name="terms"
              render={({ field }) => (
                <Checkbox
                  id="terms"
                  checked={field.value}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                  className="size-4 rounded-[3px] border-gray-400 data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600"
                />
              )}
            />
            <Label
              htmlFor="terms"
              className="text-[15px] font-normal text-slate-700"
            >
              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="text-green-600 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  className="text-green-600 hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                <span className="text-gray-500">*</span>
              </span>
            </Label>
          </div>
          {errors.terms ? (
            <p className="text-sm text-red-500">{errors.terms.message}</p>
          ) : null}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-5 h-10 w-full rounded-md bg-green-600 text-[15px] font-medium text-white hover:bg-green-700 disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <FiLoader size={16} className="animate-spin" />
              Creating account...
            </>
          ) : (
            <>
              <FaUserPlus size={16} />
              Create My Account
            </>
          )}
        </Button>
      </form>

      {/* Footer link */}
      <div className="mt-4 border-t border-gray-100 pb-5 pt-9 text-center text-[15px] text-slate-700">
        Already have an account?{" "}
        <Link href="/login" className="text-green-600 hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
