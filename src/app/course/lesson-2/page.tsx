import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/08-topic-2-reception";

export const metadata: Metadata = { title: "Lesson 2 \u00b7 Guest Reception Services" };

export default function Page() {
  return <Screen html={html} />;
}
