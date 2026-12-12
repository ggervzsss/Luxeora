import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/q07";

export const metadata: Metadata = { title: "Question 7" };

export default function Page() {
  return <Screen html={html} />;
}
