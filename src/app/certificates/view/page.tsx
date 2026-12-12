import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/33-certificate-view";

export const metadata: Metadata = { title: "Certificate view" };

export default function Page() {
  return <Screen html={html} />;
}
