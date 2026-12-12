import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/14b-lesson-3-2-no-shows-and-end-of-day";

export const metadata: Metadata = { title: "Section 3.2 No-Shows and End-of-Day Reservations" };

export default function Page() {
  return <Screen html={html} />;
}
