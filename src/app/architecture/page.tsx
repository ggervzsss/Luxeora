import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/f02-information-architecture";

export const metadata: Metadata = { title: "Information architecture" };

export default function Page() {
  return <Screen html={html} />;
}
