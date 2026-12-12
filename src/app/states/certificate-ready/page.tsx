import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t07-certificate-ready-to-claim";

export const metadata: Metadata = { title: "Certificate \u2013 ready to claim" };

export default function Page() {
  return <Screen html={html} />;
}
