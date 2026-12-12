import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/12-lesson-2-1-guest-registration-and";

export const metadata: Metadata = { title: "Section 2.1 Guest Registration and Check-In" };

export default function Page() {
  return <Screen html={html} />;
}
