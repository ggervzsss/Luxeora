import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t11-check-out-wrong-room-status";

export const metadata: Metadata = { title: "Check-out \u2013 set room status" };

export default function Page() {
  return <Screen html={html} />;
}
