import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/t02-login-invalid-credentials";

export const metadata: Metadata = { title: "Login \u2013 invalid credentials" };

export default function Page() {
  return <Screen html={html} />;
}
