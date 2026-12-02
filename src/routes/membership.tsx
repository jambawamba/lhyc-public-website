import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { PageHero, SiteShell } from "@/components/site-shell";
import { publicUrl } from "@/lib/site";

export const Route = createFileRoute("/membership")({ component: Membership });

const SCRIPT_SRC = "https://app.memberday.com/memberday-survey-embed.js";

const fees = [
  ["Household base", "$65", "Adaptive, Sailor, and Social memberships are this rate. One vote per household, cast by any member 16 or older."],
  ["Racing", "+ $215", "Charged per boat. Shared boats sort the fee among themselves. Half off after the July 4th series."],
  ["Youth", "+ $50 / $95", "$50 for one child, $95 for two or more children in the same family."],
  ["New boat", "Racing fee waived", "A new member with a new sailboat gets one year of racing at no activity fee, and still joins at the $65 Sailor level."],
];

function MembershipForm() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const mount = document.createElement("div");
    mount.dataset.memberdaySurvey = "membership-form-3";
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    node.append(mount, script);
    return () => {
      node.replaceChildren();
    };
  }, []);

  return <div ref={host} className="min-h-96 w-full" />;
}

function Membership() {
  return (
    <SiteShell>
      <PageHero
        kicker="Join"
        title="Base rate, then the sailing you actually do."
        lede="Every household starts at $65. Racing and youth add an activity fee. Adaptive fees are covered by donations. You do not need to own a boat to belong."
        image={publicUrl("/images/membership-banner.jpg")}
        alt="A Melges 15 with a red spinnaker sailing on Lake Harriet"
        focus="top"
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <ul className="divide-y divide-line border-y border-line">
          {fees.map(([name, price, note]) => (
            <li key={name} className="grid gap-2 py-6 md:grid-cols-12 md:gap-6">
              <h2 className="font-display text-2xl md:col-span-3">{name}</h2>
              <p className="font-display text-3xl text-lake md:col-span-3">{price}</p>
              <p className="leading-relaxed text-muted md:col-span-6">{note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-10">
          <MembershipForm />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">Who needs a boat</h2>
            <p className="mt-4 leading-relaxed">
              MC Scows and Melges 15s are owned by members. Twin Cities Sailing Club also brings MC scows to the line. Youth Optimists and 420s, and Adaptive Mini Illusions, are shared club boats.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Sailor and Social memberships do not require ownership. All memberships include sailing events, seminars, and social activities.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl">The season you are joining</h2>
            <p className="mt-4 leading-relaxed">
              Races run May through September: Wednesday evenings, Saturday afternoons, Sunday mornings, and holiday mornings. Around that are a fall regatta, youth sailing, adaptive sailing, and racing seminars.
            </p>
            <p className="mt-4 text-sm text-muted">
              Discounted offers are handled by the commodore, not this page.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
