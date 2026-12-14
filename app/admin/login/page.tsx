"use client";

import { signIn } from "next-auth/react";
import { Input } from "antd";
import { Button } from "antd";
import { Form } from "antd";
import { Alert } from "antd";
import { useState } from "react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await signIn("admin", {
        email,
        password,
        redirect: false,
      });

      // If signIn succeeds, we'll be redirected
      setError(null);
    } catch (error: any) {
      setError(error?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
      <div style={{ maxWidth: "400px", width: "100%", background: "#fff", padding: "40px", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <h2 style={{ marginBottom: "16px", fontSize: "20px", fontWeight: "bold", color: "#18181b" }}>Admin Login</h2>
        <p style={{ marginBottom: "24px", fontSize: "13px", color: "#8c8c8c" }}>Sign in to access the admin dashboard.</p>

        <Form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
          <Form.Item
            style={{ marginBottom: "16px" }}
            label="Email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input
              type="email"
              placeholder="admin@jewellery.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Item>

          <Form.Item
            style={{ marginBottom: "16px" }}
            label="Password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Item>

          <Form.Item>
            <Button type="submit" style={{ width: "100%" }}>
              {isLoading ? (
                <>
                  <span className="inline-block animate-spin h-4 w-4 me-3 border-b-2 border-current" />
                  Signing in
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}