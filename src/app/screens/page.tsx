import type { Metadata } from "next";
import Link from "next/link";
import { progressLabels, screens, type Progress, type ScreenEntry } from "@/screens/registry";

export const metadata: Metadata = { title: "Screen gallery" };

function ScreenCard({ s }: { s: ScreenEntry }) {
  return (
    <li>
      <Link href={s.route} className="card hoverable flex h-full flex-col gap-1 p-4 no-underline">
        <span className="h-card">{s.title}</span>
        <span className="cap break-all">{s.route}</span>
      </Link>
    </li>
  );
}

const GRID = "grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

/**
 * Every screen in the prototype. Screens that show the student's progress come first, once per
 * progress state; the rest are grouped like the pages of the design canvas.
 */
export default function ScreensPage() {
  const states = Object.keys(progressLabels) as Progress[];
  const shared = screens.filter((s) => s.state === null);
  const groups = Array.from(new Set(shared.map((s) => s.group)));
  return (
    <main className="min-h-screen bg-bg">
      <header className="bg-navy text-white">
        <div className="wrap flex flex-wrap items-end justify-between gap-4 py-10">
          <div>
            <p className="eyebrow-gold">Prototype · presenter reference</p>
            <h1 className="h-main mt-2 text-white">Luxeora screen gallery</h1>
            <p className="mt-2 max-w-2xl text-[#C2CEDC]">
              Every screen from the design canvas. Open any one, then click through the app as a student would.
            </p>
          </div>
          <div className="flex gap-2">
            <Link className="btn btn-light" href="/">
              Public website
            </Link>
            <Link className="btn btn-gold" href="/login">
              Log in as a student
            </Link>
          </div>
        </div>
      </header>
      <div className="wrap py-10">
        <h2 className="h-main mb-1">Progress states</h2>
        <p className="muted mb-6 max-w-3xl">
          These screens show the demo student&apos;s progress. Each link opens the screen in that state, and the
          prototype keeps the state as you click on. The &ldquo;Demo progress&rdquo; switcher at the bottom of
          these screens changes it.
        </p>
        {states.map((st) => (
          <section key={st} className="mb-10">
            <h3 className="h-sec mb-3">{progressLabels[st]}</h3>
            <ul className={GRID}>
              {screens
                .filter((s) => s.state === st)
                .map((s) => (
                  <ScreenCard key={s.id} s={s} />
                ))}
            </ul>
          </section>
        ))}
        <h2 className="h-main mb-6 mt-14">All other screens</h2>
        {groups.map((group) => (
          <section key={group} className="mb-10">
            <h2 className="h-sec mb-3">{group}</h2>
            <ul className={GRID}>
              {shared
                .filter((s) => s.group === group)
                .map((s) => (
                  <ScreenCard key={s.id} s={s} />
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
