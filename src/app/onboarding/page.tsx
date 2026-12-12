import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/04-onboarding";

export const metadata: Metadata = { title: "Onboarding \u00b7 Step 1" };

export default function Page() {
  return <Screen html={html} />;
}
