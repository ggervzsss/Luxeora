import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/23a-night-audit-desk";

export const metadata: Metadata = { title: "Night audit desk" };

export default function Page() {
  return <Screen html={html} />;
}
