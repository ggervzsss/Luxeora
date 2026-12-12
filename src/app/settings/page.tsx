import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/36-settings";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return <Screen html={html} />;
}
