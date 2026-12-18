"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Coins,
  House,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";

interface AdminHeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

const NAV_ITEMS = [
  { label: "Home", href: "/admin/dashboard", icon: House },
  { label: "Rates", href: "/admin/rates", icon: Coins },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;

export default function AdminHeader({ user }: AdminHeaderProps) {
  const pathname = usePathname();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const displayName = user.name?.trim() || user.email || "Admin";
  const initial = displayName.charAt(0).toUpperCase();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleLogout = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut({ callbackUrl: "/admin/login" });
    } catch {
      setIsSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#5A1A15]/60 bg-[#2B0605]/95 text-white shadow-md backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-2.5 rounded-xl px-1 py-0.5 transition hover:opacity-90"
        >
          <Image
            src="/images/logo.png"
            alt="D Square Jewellers logo"
            width={240}
            height={160}
            priority
            className="h-11 w-auto shrink-0 object-contain"
          />
          <span className="leading-tight">
            <span className="block font-serif text-sm font-bold tracking-tight text-[#F6DF9F] sm:text-base">
              D Square Jewellers
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5E6C8]/70">
              Admin Studio
            </span>
          </span>
        </Link>

        {/* Navigation */}
        <nav aria-label="Admin navigation" className="flex items-center gap-1">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#F2C96B] text-[#2B1412] shadow-sm"
                    : "text-[#F5E6C8]/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F2C96B] to-[#C9932C] text-sm font-bold text-[#2B1412]">
              {user.name?.trim() ? (
                initial
              ) : (
                <UserRound className="h-4 w-4" />
              )}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block max-w-[140px] truncate text-sm font-semibold text-white sm:max-w-[180px]">
                {displayName}
              </span>
              {user.email && user.name?.trim() && (
                <span className="block max-w-[140px] truncate text-[11px] text-[#F5E6C8]/70 sm:max-w-[180px]">
                  {user.email}
                </span>
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isSigningOut}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-300/25 bg-red-500/15 px-3 py-2 text-sm font-semibold text-red-100 transition hover:bg-red-500/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">
              {isSigningOut ? "Signing out..." : "Logout"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
