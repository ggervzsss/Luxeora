import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/27-practical-assessment";

export const metadata: Metadata = { title: "Practical assessment" };

export default function Page() {
  return <Screen html={html} />;
}
