import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/37-help-and-support";

export const metadata: Metadata = { title: "Help and support" };

export default function Page() {
  return <Screen html={html} />;
}
