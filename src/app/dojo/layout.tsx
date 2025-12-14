import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function DojoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
