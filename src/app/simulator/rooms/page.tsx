import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/16-room-selection";

export const metadata: Metadata = { title: "Room selection" };

export default function Page() {
  return <Screen html={html} />;
}
