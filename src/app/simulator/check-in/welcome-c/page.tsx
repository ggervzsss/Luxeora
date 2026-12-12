import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-wc";

export const metadata: Metadata = { title: "Check-in 1 \u00b7 Answer C" };

export default function Page() {
  return <Screen html={html} />;
}
