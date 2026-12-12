import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t06-certificate-locked";

export const metadata: Metadata = { title: "Certificate \u2013 locked" };

export default function Page() {
  return <Screen html={html} />;
}
