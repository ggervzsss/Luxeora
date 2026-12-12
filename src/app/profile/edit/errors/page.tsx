import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t24-edit-profile-errors";

export const metadata: Metadata = { title: "Edit profile \u2013 validation errors" };

export default function Page() {
  return <Screen html={html} />;
}
