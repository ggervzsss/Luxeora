import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-f1";

export const metadata: Metadata = { title: "Check-in 2 \u00b7 Booking found" };

export default function Page() {
  return <Screen html={html} />;
}
