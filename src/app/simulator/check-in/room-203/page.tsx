import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-r203";

export const metadata: Metadata = { title: "Check-in 4 \u00b7 Room 203 assigned" };

export default function Page() {
  return <Screen html={html} />;
}
