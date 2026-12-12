import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/08b-topic-3-night-audit";

export const metadata: Metadata = { title: "Lesson 3 \u00b7 Night Audit and Reports" };

export default function Page() {
  return <Screen html={html} />;
}
