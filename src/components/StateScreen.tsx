"use client";

/**
 * A screen that has one design per progress state (see src/lib/progress.ts).
 * Shows the state given by ?state= (and remembers it), else the stored state, else Halfway.
 */
import { Suspense, useEffect, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import Screen from "@/components/Screen";
import {
  DEFAULT_PROGRESS,
  isProgress,
  readProgress,
  subscribeProgress,
  writeProgress,
  type Progress,
} from "@/lib/progress";

type Variants = Record<Progress, string>;

export default function StateScreen({ variants }: { variants: Variants }) {
  return (
    <Suspense fallback={<Screen html={variants[DEFAULT_PROGRESS]} />}>
      <ChosenState variants={variants} />
    </Suspense>
  );
}

function ChosenState({ variants }: { variants: Variants }) {
  const asked = useSearchParams().get("state");
  const stored = useSyncExternalStore(subscribeProgress, readProgress, () => null);
  const forced = isProgress(asked) ? asked : null;
  const state = forced ?? stored ?? DEFAULT_PROGRESS;

  useEffect(() => {
    if (forced) writeProgress(forced);
  }, [forced]);

  // Let <Prototype /> re-apply the saved profile and settings to the newly shown markup.
  useEffect(() => {
    window.dispatchEvent(new Event("luxeora:screen"));
  }, [state]);

  return <Screen html={variants[state]} />;
}
