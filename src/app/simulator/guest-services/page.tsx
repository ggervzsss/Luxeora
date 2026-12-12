import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/22-guest-requests-complaints";

export const metadata: Metadata = { title: "Guest requests and complaints" };

export default function Page() {
  return <Screen html={html} />;
}
