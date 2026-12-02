import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteShell } from "@/components/site-shell";
import { publicUrl } from "@/lib/site";

export const Route = createFileRoute("/racing")({ component: Racing });

const times = [
  ["Saturday", "1:00 pm", "Club races through the season"],
  ["Sunday & holidays", "10:30 am", "Memorial Day, Fourth of July, Labor Day"],
  ["Wednesday nights", "6:30 pm", "Informal racing, June through August"],
];

function Racing() {
  return (
    <SiteShell>
      <PageHero
        kicker="Fleets"
        title="Racing with LHYC"
        lede="MC Scows and Melges 15s are privately owned. Youth and Adaptive boats are club-owned — and crew or social membership does not require a boat."
        image={publicUrl("/images/racing-fleet.jpg")}
        alt="MC scows rounding an orange mark on Lake Harriet"
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-4xl">When we start</h2>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {times.map(([day, time, note]) => (
            <li key={day} className="grid gap-1 py-5 sm:grid-cols-3 sm:items-baseline">
              <span className="font-medium">{day}</span>
              <span className="font-display text-2xl">{time}</span>
              <span className="text-sm text-muted">{note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
          A few dates drop for off-lake regattas. Taxi service is available to buoyed boats from the sailing dock. The 2026 sailing instructions, race-officer notes, and protest forms live with the club calendar.
        </p>
        <Link
          to="/calendar"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-medium underline decoration-brass underline-offset-4"
        >
          Check the schedule
        </Link>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
          <article>
            <p className="text-sm tracking-widest text-brass uppercase">One design</p>
            <h2 className="mt-2 font-display text-4xl">MC Scow</h2>
            <p className="mt-4 leading-relaxed">
              LHYC runs one of the largest, most active MC fleets in the country, routinely with 15 to 25 boats on the line. The boat is ILYA-sanctioned, with a national class of more than 100 fleets in 28 states.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Designed in 1950 on the M-16 hull, the MC is a 16-foot cat-rigged boat: one sail, one rudder, two bilge boards. It is meant to be sailed alone in most conditions, with room for crew in a breeze or for a day sail with family.
            </p>
            <a className="mt-5 inline-block text-sm font-medium underline decoration-brass underline-offset-4" href="https://mcscow.org/">
              MC Sailing Association
            </a>
          </article>
          <article>
            <p className="text-sm tracking-widest text-brass uppercase">Since 2022</p>
            <h2 className="mt-2 font-display text-4xl">Melges 15</h2>
            <p className="mt-4 leading-relaxed">
              The Harriet fleet you can pick out by the spinnaker. The Melges 15 is for sailors who want company in every condition. ILYA adopted it as a one-design class; a winter series runs in Florida.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Announced in 2020, the M15 has higher freeboard and a sharper entry than an MC. One sailor takes tiller and mainsheet. The other handles jib and spinnaker.
            </p>
            <a className="mt-5 inline-block text-sm font-medium underline decoration-brass underline-offset-4" href="https://www.melges15.com/">
              Melges 15 class
            </a>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl">Also on the lake</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line p-6">
            <h3 className="font-display text-2xl">Optimist & 420</h3>
            <p className="mt-3 leading-relaxed text-muted">
              The Optimist is the junior boat through age 15 — safe, durable, and a clean path into other classes. Club boats cover youth sailing, including 420s that can race Wednesday nights.
            </p>
          </div>
          <div className="rounded-lg border border-line p-6">
            <h3 className="font-display text-2xl">Illusion Mini 12</h3>
            <p className="mt-3 leading-relaxed text-muted">
              A one-design, singlehanded keelboat with foot-pedal steering, roller reefing, and car-top mounting. LHYC has modified the boats for easier handling and safer adaptive sailing.
            </p>
          </div>
        </div>
        <p className="mt-8 text-sm text-muted">
          Twin Cities Sailing Club owns several MC scows and races with LHYC.{" "}
          <a className="underline decoration-brass underline-offset-4" href="https://tcsailing.org/">
            tcsailing.org
          </a>
        </p>
      </section>
    </SiteShell>
  );
}
