import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/08b-topic-3-night-audit-fresh";
import halfway from "@/screens/html/08b-topic-3-night-audit";
import completed from "@/screens/html/08b-topic-3-night-audit-completed";
import issued from "@/screens/html/08b-topic-3-night-audit-issued";

export const metadata: Metadata = { title: "Lesson 3 \u00b7 Night Audit and Reports" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
