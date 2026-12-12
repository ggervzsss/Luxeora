import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/Main";

export const metadata: Metadata = { title: "Landing page" };

export default function Page() {
  return <Screen html={html} />;
}
