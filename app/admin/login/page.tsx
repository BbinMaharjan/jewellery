import { Suspense } from "react";
import AdminLoginForm from "./login-form";

// The login form uses Ant Design components (client-only render helpers),
// so it must sit under a Suspense boundary with Cache Components enabled.
// The fallback mirrors the page shell to avoid layout shift while streaming.
function LoginFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#2B0605] via-[#4A0E0E] to-[#631410] px-4 py-12">
      <div className="w-full max-w-md animate-pulse">
        <div className="mb-6 h-4 w-40 rounded bg-[#F5E6C8]/20" />
        <div className="h-[430px] rounded-2xl border border-[#E5C67E]/40 bg-[#FAF6EE]/90 shadow-2xl" />
        <div className="mx-auto mt-6 h-3 w-56 rounded bg-[#F5E6C8]/20" />
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <AdminLoginForm />
    </Suspense>
  );
}
