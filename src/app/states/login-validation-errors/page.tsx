import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t01-login-validation-errors";

export const metadata: Metadata = { title: "Login \u2013 validation errors" };

export default function Page() {
  return <Screen html={html} />;
}
