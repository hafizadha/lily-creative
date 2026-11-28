import { AdminGuard } from "@/components/admin/admin-guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { getSiteSettings } from "@/lib/data";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <AdminGuard>
      <AdminShell shopName={settings.shopName}>{children}</AdminShell>
    </AdminGuard>
  );
}
