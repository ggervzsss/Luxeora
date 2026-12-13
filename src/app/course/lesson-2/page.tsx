import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/08-topic-2-reception-fresh";
import halfway from "@/screens/html/08-topic-2-reception";
import completed from "@/screens/html/08-topic-2-reception-completed";
import issued from "@/screens/html/08-topic-2-reception-issued";

export const metadata: Metadata = { title: "Lesson 2 \u00b7 Guest Reception Services" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
