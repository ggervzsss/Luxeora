import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/19-manage-reservations";

export const metadata: Metadata = { title: "Manage reservations" };

export default function Page() {
  return <Screen html={html} />;
}
