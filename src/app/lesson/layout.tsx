import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function LessonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
