import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/15-simulator-dashboard";

export const metadata: Metadata = { title: "Simulator dashboard" };

export default function Page() {
  return <Screen html={html} />;
}
