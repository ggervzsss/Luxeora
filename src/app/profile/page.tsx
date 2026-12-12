import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/35-profile";

export const metadata: Metadata = { title: "Profile \u00b7 Overview" };

export default function Page() {
  return <Screen html={html} />;
}
