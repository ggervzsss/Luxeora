import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/t04-dashboard-new-student";
import halfway from "@/screens/html/05-student-dashboard";
import completed from "@/screens/html/05-student-dashboard-completed";
import issued from "@/screens/html/05-student-dashboard-issued";

export const metadata: Metadata = { title: "Student dashboard" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
