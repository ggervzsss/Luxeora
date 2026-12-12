import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/20-modify-cancel-reservation";

export const metadata: Metadata = { title: "Modify or cancel reservation" };

export default function Page() {
  return <Screen html={html} />;
}
