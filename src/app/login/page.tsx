import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/02-login";

export const metadata: Metadata = { title: "Log in" };

export default function Page() {
  return <Screen html={html} />;
}
