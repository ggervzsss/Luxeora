import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t21-course-catalog-no-results";

export const metadata: Metadata = { title: "Course catalog \u2013 no results" };

export default function Page() {
  return <Screen html={html} />;
}
