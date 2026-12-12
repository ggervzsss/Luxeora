import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t18-dialog-log-out";

export const metadata: Metadata = { title: "Dialog \u2013 log out" };

export default function Page() {
  return <Screen html={html} />;
}
