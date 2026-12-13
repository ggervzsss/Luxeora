import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/35-profile-fresh";
import halfway from "@/screens/html/35-profile-halfway";
import completed from "@/screens/html/35-profile-completed";
import issued from "@/screens/html/35-profile";

export const metadata: Metadata = { title: "Profile \u00b7 Overview" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
