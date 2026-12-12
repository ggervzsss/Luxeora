import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/24-activity-results";

export const metadata: Metadata = { title: "Activity results" };

export default function Page() {
  return <Screen html={html} />;
}
