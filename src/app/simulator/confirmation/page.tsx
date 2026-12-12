import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/18-reservation-confirmation";

export const metadata: Metadata = { title: "Reservation confirmation" };

export default function Page() {
  return <Screen html={html} />;
}
