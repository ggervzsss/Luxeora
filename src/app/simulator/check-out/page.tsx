import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/23-guest-check-out";

export const metadata: Metadata = { title: "Guest check-out" };

export default function Page() {
  return <Screen html={html} />;
}
