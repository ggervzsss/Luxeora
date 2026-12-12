import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t04-dashboard-new-student";

export const metadata: Metadata = { title: "Dashboard \u2013 new student" };

export default function Page() {
  return <Screen html={html} />;
}
