import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/29-assessment-not-passed";

export const metadata: Metadata = { title: "Assessment not passed" };

export default function Page() {
  return <Screen html={html} />;
}
