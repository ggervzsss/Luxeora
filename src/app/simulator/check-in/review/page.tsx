import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-z0";

export const metadata: Metadata = { title: "Check-in 7 \u00b7 Review and complete" };

export default function Page() {
  return <Screen html={html} />;
}
