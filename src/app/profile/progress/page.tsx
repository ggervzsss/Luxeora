import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/30-my-progress-fresh";
import halfway from "@/screens/html/30-my-progress-halfway";
import completed from "@/screens/html/30-my-progress-completed";
import issued from "@/screens/html/30-my-progress";

export const metadata: Metadata = { title: "Profile \u00b7 Progress" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
