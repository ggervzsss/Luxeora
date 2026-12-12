import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-ge";

export const metadata: Metadata = { title: "Check-in 5 \u00b7 Incomplete" };

export default function Page() {
  return <Screen html={html} />;
}
