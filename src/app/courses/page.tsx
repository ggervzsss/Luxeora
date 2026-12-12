import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/c01-01b-course-catalog";

export const metadata: Metadata = { title: "Course catalog" };

export default function Page() {
  return <Screen html={html} />;
}
