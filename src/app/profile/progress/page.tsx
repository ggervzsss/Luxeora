import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/30-my-progress";

export const metadata: Metadata = { title: "Profile \u00b7 Progress" };

export default function Page() {
  return <Screen html={html} />;
}
