import type { Metadata } from "next";
import { PortalDashboard } from "@/components/portal/PortalDashboard";

export const metadata: Metadata = { title: "Member portal | Girls Into VC", robots: { index: false } };

export default function PortalPage() {
  return <PortalDashboard />;
}
