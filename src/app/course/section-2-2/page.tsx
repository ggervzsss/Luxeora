import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/13-lesson-2-2-managing-guest-requests";

export const metadata: Metadata = { title: "Section 2.2 Managing Guest Requests and Concerns" };

export default function Page() {
  return <Screen html={html} />;
}
