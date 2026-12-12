import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/23e-night-audit-results";

export const metadata: Metadata = { title: "Night audit results" };

export default function Page() {
  return <Screen html={html} />;
}
