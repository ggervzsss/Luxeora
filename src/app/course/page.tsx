import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/06-course-overview-fresh";
import halfway from "@/screens/html/06-course-overview";
import completed from "@/screens/html/06-course-overview-completed";
import issued from "@/screens/html/06-course-overview-issued";

export const metadata: Metadata = { title: "Course overview" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
