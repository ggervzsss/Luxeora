import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/07-topic-1-reservations-fresh";
import halfway from "@/screens/html/07-topic-1-reservations";
import completed from "@/screens/html/07-topic-1-reservations-completed";
import issued from "@/screens/html/07-topic-1-reservations-issued";

export const metadata: Metadata = { title: "Lesson 1 \u00b7 Hotel Reservation Management" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
