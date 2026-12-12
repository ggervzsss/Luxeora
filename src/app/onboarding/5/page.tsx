import type { Metadata } from "next";
import Screen from "@/components/Screen";
import html from "@/screens/html/onb-5";

export const metadata: Metadata = { title: "Onboarding \u00b7 Step 5" };

export default function Page() {
  return <Screen html={html} />;
}
