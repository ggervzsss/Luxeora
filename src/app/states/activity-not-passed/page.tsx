import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t12-activity-results-not-passed";

export const metadata: Metadata = { title: "Activity results \u2013 not passed" };

export default function Page() {
  return <Screen html={html} />;
}
