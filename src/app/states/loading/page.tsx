import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t20-loading-screen";

export const metadata: Metadata = { title: "Loading screen" };

export default function Page() {
  return <Screen html={html} />;
}
