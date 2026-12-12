import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-k0";

export const metadata: Metadata = { title: "Check-in 6 \u00b7 Room key" };

export default function Page() {
  return <Screen html={html} />;
}
