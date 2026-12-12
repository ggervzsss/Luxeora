import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/17-new-reservation";

export const metadata: Metadata = { title: "New reservation" };

export default function Page() {
  return <Screen html={html} />;
}
