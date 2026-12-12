import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/09-lesson-1-1-hotel-room-types";

export const metadata: Metadata = { title: "Section 1.1 Hotel Room Types and Availability" };

export default function Page() {
  return <Screen html={html} />;
}
