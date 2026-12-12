import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/34-verify-certificate";

export const metadata: Metadata = { title: "Verify a certificate" };

export default function Page() {
  return <Screen html={html} />;
}
