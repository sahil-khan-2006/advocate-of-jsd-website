import React from "react";
import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";
import {
  isAdminAuthenticated,
  isUsingDefaultSandboxPassword,
} from "@/lib/auth";

export const metadata: Metadata = {
  title: "Administrator CMS Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const sandboxHint = isUsingDefaultSandboxPassword() ? "JSDAdmin@2026" : null;

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      sandboxHint={sandboxHint}
    />
  );
}
