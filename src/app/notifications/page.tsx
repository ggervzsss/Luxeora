import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/39-notifications";

export const metadata: Metadata = { title: "Notifications" };

export default function Page() {
  return <Screen html={html} />;
}
