import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/q11";

export const metadata: Metadata = { title: "Question 11" };

export default function Page() {
  return <Screen html={html} />;
}
