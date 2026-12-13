import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/25-assessment-overview";

export const metadata: Metadata = { title: "Assessment overview \u00b7 Ready to start" };

export default function Page() {
  return <Screen html={html} />;
}
