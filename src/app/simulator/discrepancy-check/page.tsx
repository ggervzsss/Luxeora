import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/23b-room-status-discrepancy-check";

export const metadata: Metadata = { title: "Room status discrepancy check" };

export default function Page() {
  return <Screen html={html} />;
}
