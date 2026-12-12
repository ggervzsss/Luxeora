import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/q13";

export const metadata: Metadata = { title: "Question 13" };

export default function Page() {
  return <Screen html={html} />;
}
