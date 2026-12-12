import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/10-lesson-1-2-processing-guest-reservations";

export const metadata: Metadata = { title: "Section 1.2 Processing Guest Reservations" };

export default function Page() {
  return <Screen html={html} />;
}
