import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/14-lesson-2-3-guest-check-out-procedures";

export const metadata: Metadata = { title: "Section 2.3 Guest Check-Out Procedures" };

export default function Page() {
  return <Screen html={html} />;
}
