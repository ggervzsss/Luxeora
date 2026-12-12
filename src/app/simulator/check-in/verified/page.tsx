import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-v1";

export const metadata: Metadata = { title: "Check-in 3 \u00b7 All ticked" };

export default function Page() {
  return <Screen html={html} />;
}
