"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, Form, Input } from "antd";
import { ArrowLeft, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginForm() {
  const router = useRouter();
  const callbackUrl = "/admin/dashboard";

  const [authError, setAuthError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);

    try {
      // redirect: false lets us handle success/error explicitly instead of
      // relying on NextAuth's redirect to a generic error route.
      const result = await signIn("credentials", {
        email: values.email.toLowerCase().trim(),
        password: values.password,
        redirect: false,
        callbackUrl,
      });

      if (!result || result.error) {
        setAuthError("Invalid email or password. Please try again.");
        return;
      }

      // Session cookie is set by NextAuth — go to the requested admin page.
      router.replace(result.url ?? callbackUrl);
      router.refresh();
    } catch {
      setAuthError("Unable to sign in right now. Please try again.");
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B0605] via-[#4A0E0E] to-[#631410] px-4 py-12 text-[#2B1412]">
      {/* Subtle Ambient Gold Glows */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#D99B26]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#F2C96B]/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        {/* Top Back Link */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#F5E6C8]/85 transition hover:text-[#F2C96B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to D Square Jewellers
        </Link>

        {/* Login Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E5C67E]/40 bg-[#FAF6EE] shadow-2xl">
          {/* Gold Top Trim */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#B87D14] via-[#F2C96B] to-[#B87D14]" />

          <div className="px-6 py-8 sm:px-8 sm:py-10">
            {/* Brand Header */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4A0E0E] to-[#631410] text-[#F2C96B] shadow-md">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F6E6CE] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#8A611C]">
                <Sparkles className="h-3 w-3" />
                Admin Portal
              </div>
              <h1 className="mt-3 font-serif text-2xl font-bold text-[#3A0A08] sm:text-3xl">
                D Square Jewellers
              </h1>
              <p className="mt-1 text-xs text-stone-600">
                Sign in to manage daily Gold 24K &amp; Silver rates
              </p>
            </div>

            {authError && (
              <Alert
                type="error"
                showIcon
                message={authError}
                className="mb-5 !rounded-xl"
              />
            )}

            <Form
              layout="vertical"
              onFinish={handleSubmit(onSubmit)}
              requiredMark={false}
            >
              <Form.Item
                label={
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4A0E0E]">
                    Email Address
                  </span>
                }
                validateStatus={errors.email ? "error" : undefined}
                help={errors.email?.message}
              >
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      size="large"
                      type="email"
                      autoComplete="email"
                      placeholder="admin@dsquarejewellers.com"
                      prefix={
                        <Mail className="mr-1.5 h-4 w-4 text-[#8A611C]" />
                      }
                      className="!rounded-xl !border-[#E6DCCB] !bg-white"
                    />
                  )}
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4A0E0E]">
                    Password
                  </span>
                }
                validateStatus={errors.password ? "error" : undefined}
                help={errors.password?.message}
              >
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <Input.Password
                      {...field}
                      size="large"
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      prefix={
                        <Lock className="mr-1.5 h-4 w-4 text-[#8A611C]" />
                      }
                      className="!rounded-xl !border-[#E6DCCB] !bg-white"
                    />
                  )}
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={isSubmitting}
                className="!mt-2 !h-11 !rounded-xl !border-none !bg-gradient-to-r !from-[#4A0E0E] !to-[#631410] !font-semibold !text-white !shadow-md transition hover:!from-[#3A0A08] hover:!to-[#4A0E0E]"
              >
                {isSubmitting ? "Signing in..." : "Sign In to Dashboard"}
              </Button>
            </Form>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#F5E6C8]/65">
          Protected area • Authorized administrators only
        </p>
      </div>
    </div>
  );
}
