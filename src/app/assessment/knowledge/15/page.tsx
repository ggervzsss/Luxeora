import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/q15";

export const metadata: Metadata = { title: "Question 15" };

export default function Page() {
  return <Screen html={html} />;
}
