import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
