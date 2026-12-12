import type { Metadata } from "next";
import Link from "next/link";
import { screens } from "@/screens/registry";

export const metadata: Metadata = { title: "Screen gallery" };

/** Every screen in the prototype, grouped like the pages of the design canvas. */
export default function ScreensPage() {
  const groups = Array.from(new Set(screens.map((s) => s.group)));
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
        {groups.map((group) => (
          <section key={group} className="mb-10">
            <h2 className="h-sec mb-3">{group}</h2>
            <ul className="grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {screens
                .filter((s) => s.group === group)
                .map((s) => (
                  <li key={s.id}>
                    <Link
                      href={s.route}
                      className="card hoverable flex h-full flex-col gap-1 p-4 no-underline"
                    >
                      <span className="h-card">{s.title}</span>
                      <span className="cap break-all">{s.route}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
