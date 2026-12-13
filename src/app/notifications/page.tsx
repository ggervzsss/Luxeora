import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/39-notifications-fresh";
import halfway from "@/screens/html/39-notifications-halfway";
import completed from "@/screens/html/39-notifications-completed";
import issued from "@/screens/html/39-notifications";

export const metadata: Metadata = { title: "Notifications" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
