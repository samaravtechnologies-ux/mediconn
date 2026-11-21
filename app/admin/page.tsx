import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { AdminPanelLayout } from "@/components/admin/AdminPanelLayout";

export const metadata: Metadata = {
  title: "Admin Panel | Medicon Group Services & CMS Management",
  description: "Manage hospital consulting services, section bands, schema data, and hospital inquiries.",
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token || !verifySessionToken(token).valid) {
    redirect("/login?from=/admin");
  }

  return <AdminPanelLayout />;
}
