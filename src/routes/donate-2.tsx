import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { WildApricotWidget } from "@/components/wild-apricot-widget";

export const Route = createFileRoute("/donate-2")({ component: DonateTwoPage });

function DonateTwoPage() {
  return (
    <SiteShell bare>
      <WildApricotWidget path="donation" title="Donation form" height={880} />
    </SiteShell>
  );
}
