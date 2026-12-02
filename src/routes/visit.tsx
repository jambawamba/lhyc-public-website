import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteShell } from "@/components/site-shell";
import { links, publicUrl } from "@/lib/site";

export const Route = createFileRoute("/visit")({ component: Visit });

const tools = [
  ["Calendar", "Races, youth nights, and social dates.", "/calendar"],
  ["Webcam", "A look at the lake before you leave the house.", links.webcam],
  ["Weather", "Wind and the day’s forecast for Minneapolis.", links.weather],
  ["Buoy permits", "Minneapolis Park Board storage for boats on the lake.", "https://www.minneapolisparks.org/rentals__permits/watercraft_storage__rentals/sailboat_buoy_rentals/"],
];

function Visit() {
  return (
    <SiteShell>
      <PageHero
        kicker="The pavilion"
        title="Northwest shore, just east of the bandshell."
        lede="Lake Harriet Yacht Club Sailing Pavilion, 4135 W Lake Harriet Pkwy, Minneapolis, MN 55409. The lake is a public park. Recreational motorboats are not allowed, which is why the racing is this good."
        image={publicUrl("/images/visit-pavilion.jpg")}
        alt="Aerial view of the Lake Harriet sailing pavilion, dock, and boats"
      />

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:grid-cols-2">
        {tools.map(([title, text, href]) => {
          const className = "rounded-lg border border-line p-6 hover:bg-sand/40";
          const body = (
            <>
              <h2 className="font-display text-2xl">{title}</h2>
              <p className="mt-2 text-muted">{text}</p>
            </>
          );
          return href.startsWith("/") ? (
            <Link key={title} to={href} className={className}>
              {body}
            </Link>
          ) : (
            <a key={title} href={href} className={className}>
              {body}
            </a>
          );
        })}
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl">Since July 1941</h2>
            <p className="mt-4 leading-relaxed">
              The club held its first races in July 1941 and, on May 1, 1947, incorporated as a Minnesota non-profit. The articles still say the purpose plainly: promote the physical and mental culture and social interests of the members, and advance aquatic sport — especially yachting, seamanship, and regattas.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              The sailboat is a public symbol of Minneapolis. LHYC is one of the reasons it still is.
            </p>
          </div>
          <div>
            <h2 className="font-display text-4xl">Off the racecourse</h2>
            <ul className="mt-4 space-y-4 leading-relaxed text-muted">
              <li>
                <span className="font-medium text-ink">Parties.</span> Members host casual gatherings after races. Open to the club and to everyone who raced that day.
              </li>
              <li>
                <span className="font-medium text-ink">Launch days.</span> Extra hands for the heavy lifting, plus coffee, as the fleet comes out of winter.
              </li>
              <li>
                <span className="font-medium text-ink">Fall banquet.</span> Awards for racing, volunteering, and the rest of the season.
              </li>
              <li>
                <span className="font-medium text-ink">Apostle Islands.</span> A three-day keelboat cruise on Lake Superior with Twin Cities Sailing Club, open to every experience level.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
