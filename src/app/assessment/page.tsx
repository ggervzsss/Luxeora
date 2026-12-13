import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/25-assessment-overview-fresh";
import halfway from "@/screens/html/t05-assessment-locked";
import completed from "@/screens/html/25-assessment-overview-completed";
import issued from "@/screens/html/25-assessment-overview-issued";

export const metadata: Metadata = { title: "Assessment overview" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
