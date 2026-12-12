import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/f03-user-flows";

export const metadata: Metadata = { title: "User flows" };

export default function Page() {
  return <Screen html={html} />;
}
