import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/11-lesson-1-3-managing-modifying-and";

export const metadata: Metadata = { title: "Section 1.3 Managing, Modifying and Cancelling Bookings" };

export default function Page() {
  return <Screen html={html} />;
}
