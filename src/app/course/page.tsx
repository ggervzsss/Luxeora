import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/06-course-overview";

export const metadata: Metadata = { title: "Course overview" };

export default function Page() {
  return <Screen html={html} />;
}
