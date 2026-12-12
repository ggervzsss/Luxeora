import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/38-academic-references";

export const metadata: Metadata = { title: "Academic references" };

export default function Page() {
  return <Screen html={html} />;
}
