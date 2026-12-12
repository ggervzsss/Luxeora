import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t17-dialog-claim-certificate";

export const metadata: Metadata = { title: "Dialog \u2013 claim certificate" };

export default function Page() {
  return <Screen html={html} />;
}
