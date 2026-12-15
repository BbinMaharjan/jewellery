"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input, Button, Form, Alert, Checkbox } from "antd";

export default function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFinish = async (values: {
    email: string;
    password: string;
    remember?: boolean;
  }) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn("admin", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      } else if (result?.ok) {
        router.push("/admin");
        router.refresh();
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Login failed. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FDF8F0] to-[#F6E6CE] px-4">
      <div className="max-w-[420px] w-full bg-white p-8 sm:p-10 rounded-2xl border border-[#E5CFA8] shadow-[0_10px_30px_rgba(74,14,14,0.08)]">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <h1
            className="text-2xl font-bold text-[#4A0E0E]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            D Square Jewellers
          </h1>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#D99B26] font-semibold mt-1">
            Admin Portal
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#4A0E0E]">Admin Login</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Sign in to update daily gold and silver rates.
          </p>
        </div>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            closable
            onClose={() => setError(null)}
            className="mb-5"
          />
        )}

        <Form
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{ remember: true }}
          requiredMark={false}
        >
          <Form.Item
            name="email"
            label={<span className="font-medium text-[#4A0E0E]">Email</span>}
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email address!" },
            ]}
          >
            <Input
              size="large"
              type="email"
              placeholder="admin@jewellery.com"
              autoComplete="email"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span className="font-medium text-[#4A0E0E]">Password</span>}
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password
              size="large"
              placeholder="Password"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked" className="mb-5">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={isLoading}
              block
              style={{
                backgroundColor: "#4A0E0E",
                borderColor: "#4A0E0E",
                fontWeight: 600,
              }}
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
