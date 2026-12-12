import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/31-achievements";

export const metadata: Metadata = { title: "Profile \u00b7 Achievements" };

export default function Page() {
  return <Screen html={html} />;
}
