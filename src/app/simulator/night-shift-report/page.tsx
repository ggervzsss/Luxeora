import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/23d-night-shift-report";

export const metadata: Metadata = { title: "Night shift report" };

export default function Page() {
  return <Screen html={html} />;
}
