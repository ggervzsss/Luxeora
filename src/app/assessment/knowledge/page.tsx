import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/26-knowledge-assessment";

export const metadata: Metadata = { title: "Knowledge assessment" };

export default function Page() {
  return <Screen html={html} />;
}
