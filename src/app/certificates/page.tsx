import type { Metadata } from "next";
import StateScreen from "@/components/StateScreen";
import fresh from "@/screens/html/32-my-certificates-fresh";
import halfway from "@/screens/html/t06-certificate-locked";
import completed from "@/screens/html/t07-certificate-ready-to-claim";
import issued from "@/screens/html/32-my-certificates";

export const metadata: Metadata = { title: "My certificates" };

/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */
export default function Page() {
  return <StateScreen variants={{ fresh, halfway, completed, issued }} />;
}
