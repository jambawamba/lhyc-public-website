import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { WildApricotWidget } from "@/components/wild-apricot-widget";

export const Route = createFileRoute("/membership-2")({ component: MembershipTwoPage });

function MembershipTwoPage() {
  return (
    <SiteShell bare>
      <WildApricotWidget path="membership" title="Membership form" height={1720} />
    </SiteShell>
  );
}
