import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t22-night-audit-answer-not-correct";

export const metadata: Metadata = { title: "Night audit \u2013 answer not correct" };

export default function Page() {
  return <Screen html={html} />;
}
