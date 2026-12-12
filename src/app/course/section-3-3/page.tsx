import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/14c-lesson-3-3-daily-occupancy-report";

export const metadata: Metadata = { title: "Section 3.3 Daily Occupancy Report and Shift Handover" };

export default function Page() {
  return <Screen html={html} />;
}
