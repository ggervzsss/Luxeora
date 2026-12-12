import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t19-success-toast-lesson-complete";

export const metadata: Metadata = { title: "Success toast \u2013 section complete" };

export default function Page() {
  return <Screen html={html} />;
}
