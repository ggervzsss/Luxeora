import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t14-verify-certificate-not-found";

export const metadata: Metadata = { title: "Verify \u2013 certificate not found" };

export default function Page() {
  return <Screen html={html} />;
}
