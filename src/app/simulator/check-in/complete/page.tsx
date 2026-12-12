import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/ci-z1";

export const metadata: Metadata = { title: "Check-in complete" };

export default function Page() {
  return <Screen html={html} />;
}
