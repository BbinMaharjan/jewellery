"use client";

import { SessionProvider, Session } from "next-auth/react";

export interface AdminProvidersProps {
  session: Session | null;
  children: React.ReactNode;
}

export function AdminProviders({ session, children }: AdminProvidersProps) {
  return <SessionProvider session={session}>{children}</SessionProvider>;
}