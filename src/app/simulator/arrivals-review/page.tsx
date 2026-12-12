import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/23c-end-of-day-arrivals-review";

export const metadata: Metadata = { title: "End-of-day arrivals review" };

export default function Page() {
  return <Screen html={html} />;
}
