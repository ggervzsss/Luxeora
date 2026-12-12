import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/14a-lesson-3-1-room-status-reconciliation";

export const metadata: Metadata = { title: "Section 3.1 Room Status Reconciliation" };

export default function Page() {
  return <Screen html={html} />;
}
