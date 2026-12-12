import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/03-register";

export const metadata: Metadata = { title: "Create an account" };

export default function Page() {
  return <Screen html={html} />;
}
