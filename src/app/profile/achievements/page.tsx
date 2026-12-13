import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/31-achievements-fresh";
import halfway from "@/screens/html/31-achievements-halfway";
import completed from "@/screens/html/31-achievements-completed";
import issued from "@/screens/html/31-achievements";

export const metadata: Metadata = { title: "Profile \u00b7 Achievements" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
