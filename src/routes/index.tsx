import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { links, publicUrl } from "@/lib/site";

export const Route = createFileRoute("/")({ component: Home });

const programs = [
  {
    to: "/racing",
    title: "Racing",
    text: "MC Scows and Melges 15s, from Wednesday nights to weekend series. One of the country’s most active scow fleets, in a city park.",
  },
  {
    to: "/youth",
    title: "Youth",
    text: "Friday evenings, June through August. Club boats, no ownership required, ages 7 and up.",
  },
  {
    to: "/adaptive",
    title: "Adaptive",
    text: "Award-winning sailing in club-owned Mini Illusions. Boat ownership is not required.",
  },
  {
    to: "/membership",
    title: "Membership",
    text: "A $65 household base, then a simple activity fee for racing or youth. Social membership needs no boat.",
  },
];

function Home() {
  return (
    <SiteShell>
      <section className="relative min-h-[36rem] overflow-hidden bg-deep text-foam">
        <img
          src={publicUrl("/images/home-racing.jpg")}
          alt="A fleet of scows racing on Lake Harriet"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto flex min-h-[36rem] max-w-6xl flex-col justify-end px-5 py-16">
          <p className="text-sm tracking-widest text-sand uppercase">Minneapolis · Since 1941</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl leading-none md:text-7xl">
            Racers wanted.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Lake Harriet Yacht Club is dedicated to sailboat racing on Lake Harriet. From kids to nationally ranked racers, there is a place to learn and have fun.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/racing"
              className="inline-flex min-h-11 items-center rounded-full bg-foam px-5 text-sm font-medium text-ink"
            >
              The fleets
            </Link>
            <Link
              to="/membership"
              className="inline-flex min-h-11 items-center rounded-full border border-foam px-5 text-sm font-medium text-foam"
            >
              Join the club
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-display text-4xl leading-tight">A full season on one city lake.</h2>
        </div>
        <div className="md:col-span-7">
          <p className="text-lg leading-relaxed text-ink">
            From racing fleets of MC Scows and Melges 15s to Youth Sailing and an award-winning Adaptive program, LHYC welcomes sailors of all levels and abilities. We sail through the week from early May to late September — races, outings, and parties included.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {[
              ["Season", "May–Sept"],
              ["MC starts", "15–25 boats"],
              ["Youth", "Ages 7+"],
              ["Club", "All volunteer"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs tracking-wide text-muted uppercase">{k}</dt>
                <dd className="mt-1 font-display text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-6xl gap-px px-5 py-16 sm:grid-cols-2">
          {programs.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group border border-line bg-foam p-7 transition-colors hover:bg-sand/50"
            >
              <h3 className="font-display text-3xl">{item.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{item.text}</p>
              <span className="mt-6 inline-block text-sm font-medium text-brass">Learn more</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <img
          src={publicUrl("/images/intro-racing.jpg")}
          alt="Racing with LHYC: MC scows, M scows, and 420s from May to September"
          className="w-full rounded-lg"
        />
        <div>
          <p className="text-sm tracking-widest text-brass uppercase">On the water</p>
          <h2 className="mt-2 font-display text-4xl">Short races. A lot of them.</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Saturday races begin at 1:00 pm. Sunday and holiday mornings start at 10:30. Wednesday nights, June through August, go off at 6:30. A taxi boat runs from the sailing dock on the northwest shore.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
            <Link className="underline decoration-brass underline-offset-4" to="/calendar">
              Calendar
            </Link>
            <Link className="underline decoration-brass underline-offset-4" to="/webcam">
              Webcam
            </Link>
            <a className="underline decoration-brass underline-offset-4" href={links.weather}>
              Weather
            </a>
            <Link className="underline decoration-brass underline-offset-4" to="/visit">
              Find the pavilion
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
