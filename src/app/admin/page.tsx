import React from "react";
import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";
import { isAdminAuthenticated } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Administrator CMS Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  return <AdminDashboardClient initialAuthenticated={authenticated} />;
}
