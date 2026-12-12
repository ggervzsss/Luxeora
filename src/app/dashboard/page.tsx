import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/05-student-dashboard";

export const metadata: Metadata = { title: "Student dashboard" };

export default function Page() {
  return <Screen html={html} />;
}
