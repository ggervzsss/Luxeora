import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-r0";

export const metadata: Metadata = { title: "Check-in 4 \u00b7 Choose a room" };

export default function Page() {
  return <Screen html={html} />;
}
