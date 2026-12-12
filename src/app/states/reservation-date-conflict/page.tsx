import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t08-new-reservation-date-conflict";

export const metadata: Metadata = { title: "New reservation \u2013 date conflict" };

export default function Page() {
  return <Screen html={html} />;
}
