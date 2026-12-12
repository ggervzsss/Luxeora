import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t13-verify-valid-certificate";

export const metadata: Metadata = { title: "Verify \u2013 valid certificate" };

export default function Page() {
  return <Screen html={html} />;
}
