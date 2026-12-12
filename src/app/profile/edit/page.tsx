import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/35b-edit-profile";

export const metadata: Metadata = { title: "Edit profile" };

export default function Page() {
  return <Screen html={html} />;
}
