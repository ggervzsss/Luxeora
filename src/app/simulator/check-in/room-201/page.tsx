import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-r201";

export const metadata: Metadata = { title: "Check-in 4 \u00b7 Room 201 not suitable" };

export default function Page() {
  return <Screen html={html} />;
}
