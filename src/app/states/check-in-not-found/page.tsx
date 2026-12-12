import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t10-check-in-reservation-not-found";

export const metadata: Metadata = { title: "Check-in \u2013 reservation not found" };

export default function Page() {
  return <Screen html={html} />;
}
