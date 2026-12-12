import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/f01-design-system";

export const metadata: Metadata = { title: "Design system" };

export default function Page() {
  return <Screen html={html} />;
}
