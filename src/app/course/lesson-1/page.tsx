import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/07-topic-1-reservations";

export const metadata: Metadata = { title: "Lesson 1 \u00b7 Hotel Reservation Management" };

export default function Page() {
  return <Screen html={html} />;
}
