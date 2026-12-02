import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteShell } from "@/components/site-shell";
import { links, publicUrl } from "@/lib/site";

export const Route = createFileRoute("/adaptive")({ component: Adaptive });

function Adaptive() {
  return (
    <SiteShell>
      <PageHero
        kicker="Adaptive sailing"
        title="Freedom on the water."
        lede="Sailors with physical challenges use a growing fleet of club-owned Mini Illusion boats. Ownership is not required."
        image={publicUrl("/images/adaptive-fleet.jpg")}
        alt="Two LHYC adaptive sailboats with H on the sails on Lake Harriet"
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl">The boats</h2>
          <p className="mt-4 leading-relaxed">
            A deep cockpit sits under the boom, so sailors are not asked to hike. About 350 pounds of lead in the keel keeps the boat from capsizing. A rudder joystick at the front of the cockpit makes Lake Harriet manageable without a lot of physical effort.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Solar panels in the bow run a pump that clears rainwater after storms. The Illusion Mini 12 is a one-design keelboat: foot-pedal steering, genoa roller reefing, full trimming, and a hull that can ride on a car top. LHYC has kept modifying the design for easier handling and safety.
          </p>
        </div>
        <div>
          <h2 className="font-display text-4xl">How a week works</h2>
          <p className="mt-4 leading-relaxed">
            Volunteers help rig, and help sailors get in and out. Others follow in motorboats with radios, coaching and keeping everyone safe. The program has built friendships off the water as well as on it.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            In 2011 the program received the U.S. Sailing Outstanding Program for Disabled Sailors Award. Monthly races run in the modified Illusion 12s through the season.
          </p>
          <a
            href={links.commodore}
            className="mt-6 inline-flex min-h-11 items-center text-sm font-medium underline decoration-brass underline-offset-4"
          >
            Sail or volunteer — commodore@lhycsailing.com
          </a>
        </div>
      </section>

      <section className="border-t border-line bg-deep text-foam">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-sm tracking-widest text-sand uppercase">Since 2007</p>
            <h2 className="mt-2 font-display text-4xl">A donated fleet, then a lot of work.</h2>
            <p className="mt-4 leading-relaxed text-sand">
              Courage Center Duluth gave LHYC three Illusion Mini 12s — one set of sails and one set of keel weights among them. Members melted lead for the keels until three boats actually sailed. In 2010 the Judd Goldman Sailing Center in Chicago donated a 2.4 meter boat after finding the program online.
            </p>
          </div>
          <div className="rounded-lg bg-ink p-7">
            <h3 className="font-display text-3xl">Keep it affordable</h3>
            <p className="mt-3 leading-relaxed text-sand">
              The club is all-volunteer. Gifts cover equipment and program costs so Adaptive memberships stay at the $65 household base.
            </p>
            <a
              href={links.donate}
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-foam px-5 text-sm font-medium text-ink"
            >
              Make a donation
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
