import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteShell } from "@/components/site-shell";
import { links, publicUrl } from "@/lib/site";

export const Route = createFileRoute("/youth")({ component: Youth });

const basics = [
  ["When", "Friday evenings, 5:30 pm until sunset, June through August."],
  ["Boats", "Seven club Optimists and four 420s. Once checked out, families may sail May through September."],
  ["Ages", "Appropriate for ages 7 and above. Families should already have basic sailing skills."],
  ["Racing", "420s can join Wednesday evening races. A July regatta is there for kids ready to try."],
  ["Parents", "Help rig, drive the safety boat, or kayak alongside. Evenings end with a debrief and ice cream."],
  ["Training", "No formal classes at the club. Informal coaching comes from parents and members."],
];

function Youth() {
  return (
    <SiteShell>
      <PageHero
        kicker="Youth sailing"
        title="Fridays on the lake."
        lede="A safe, social way for kids to explore Lake Harriet, gain confidence, play sailing games, and build skill — without owning a boat."
        image={publicUrl("/images/youth-fleet.jpg")}
        alt="Youth sailors in Optimist dinghies on Lake Harriet"
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-display text-4xl">What the program is for</h2>
          <ul className="mt-6 space-y-4 leading-relaxed">
            <li>A safe, fun way for kids to sail, get confident, and make sailing friends.</li>
            <li>A range of days, from games on the water to actual racing.</li>
            <li>Room for parents to be in it with their kids, not just drop them off.</li>
          </ul>
          <p className="mt-6 leading-relaxed text-muted">
            Enrollment is first-come and limited by the boats. Membership is online.
          </p>
          <a className="mt-6 inline-block text-sm font-medium underline decoration-brass underline-offset-4" href={links.youth}>
            youth@lhycsailing.com
          </a>
        </div>
        <dl className="md:col-span-7">
          {basics.map(([label, text]) => (
            <div key={label} className="grid gap-1 border-t border-line py-5 sm:grid-cols-4">
              <dt className="text-sm font-medium tracking-wide text-brass uppercase">{label}</dt>
              <dd className="sm:col-span-3 leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl">If you want a class first</h2>
          <p className="mt-3 max-w-2xl text-muted">
            LHYC does not run a formal sailing school. Nearby programs that do:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["Minneapolis Sailing Center", "https://sailmpls.org/"],
              ["Minneapolis Park & Recreation Board", "https://www.minneapolisparks.org/activities__events/water_activities/classes_lessons__clubs/"],
              ["Wayzata Sailing School", "http://www.wayzatasailing.org/summer-camps-all/"],
              ["Lake Minnetonka Sailing School", "http://lmss.us/?post_type=gallery&p=1521"],
              ["Twin Cities Youth Sailing", "http://twincitiesyouthsailing.com/wp/"],
              ["Youth calendar on the club site", "https://lhycsailing.com/youthcalendar"],
            ].map(([label, href]) => (
              <li key={href}>
                <a className="underline decoration-brass underline-offset-4" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
