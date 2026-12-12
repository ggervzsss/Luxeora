import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/28-assessment-passed";

export const metadata: Metadata = { title: "Assessment passed" };

export default function Page() {
  return <Screen html={html} />;
}
