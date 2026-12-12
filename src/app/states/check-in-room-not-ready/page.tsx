import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t09-check-in-room-not-ready";

export const metadata: Metadata = { title: "Check-in \u2013 room not ready" };

export default function Page() {
  return <Screen html={html} />;
}
