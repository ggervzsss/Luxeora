import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t05-assessment-locked";

export const metadata: Metadata = { title: "Assessment \u2013 locked" };

export default function Page() {
  return <Screen html={html} />;
}
