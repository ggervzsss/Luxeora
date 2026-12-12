import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-wb";

export const metadata: Metadata = { title: "Check-in 1 \u00b7 Answer B" };

export default function Page() {
  return <Screen html={html} />;
}
