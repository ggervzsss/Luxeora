import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t15-empty-state-no-reservation";

export const metadata: Metadata = { title: "Empty state \u2013 no reservation" };

export default function Page() {
  return <Screen html={html} />;
}
