import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/32-my-certificates";

export const metadata: Metadata = { title: "My certificates" };

export default function Page() {
  return <Screen html={html} />;
}
