import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t16-dialog-cancel-reservation";

export const metadata: Metadata = { title: "Dialog \u2013 cancel reservation" };

export default function Page() {
  return <Screen html={html} />;
}
