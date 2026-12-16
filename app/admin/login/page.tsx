"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input, Button, Form } from "antd";
import { ArrowRight } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email").trim(),
  password: z.string().min(1, "Password is required").trim(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setError(
          result.error || result.message || "Invalid email or password.",
        );
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8F2] px-4">
      <div className="bg-white rounded-xl shadow-xl border border-[#E6DCCB] w-full max-w-md p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7C1D18] text-center">
          D Square Jewellers
        </p>
        <h2 className="mt-1 text-2xl font-bold text-[#4A0E0E] mb-6 text-center">
          Admin Sign In
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[#FDE8E8] text-[#4A0E0E] text-sm">
            {error}
          </div>
        )}

        <Form
          layout="vertical"
          onFinish={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <Form.Item
            label="Email address"
            validateStatus={errors.email ? "error" : undefined}
            help={errors.email?.message}
          >
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="email"
                  placeholder="admin@dsquarejewellers.com"
                  autoComplete="email"
                  size="large"
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="Password"
            validateStatus={errors.password ? "error" : undefined}
            help={errors.password?.message}
          >
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <Input.Password
                  {...field}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  size="large"
                />
              )}
            />
          </Form.Item>

          <Form.Item className="mb-0 pt-2">
            <Button
              type="primary"
              htmlType="submit"
              loading={isLoading}
              disabled={isLoading}
              className="w-full h-11 rounded-lg font-medium text-white bg-[#4A0E0E] hover:bg-[#3A0C0C] border-none flex items-center justify-center gap-2"
            >
              <span>{isLoading ? "Signing In..." : "Sign In"}</span>
              {!isLoading && <ArrowRight className="w-4 h-4" />}
            </Button>
          </Form.Item>
        </Form>

        <p className="mt-6 text-center text-sm text-[#6B7280]">
          <Link
            href="/"
            className="underline text-[#4A0E0E] hover:text-[#3A0C0C] transition-colors"
          >
            Back to D Square Jewellers Rates
          </Link>
        </p>
      </div>
    </div>
  );
}
