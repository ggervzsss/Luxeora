import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t23-profile-updated";

export const metadata: Metadata = { title: "Profile \u2013 changes saved" };

export default function Page() {
  return <Screen html={html} />;
}
