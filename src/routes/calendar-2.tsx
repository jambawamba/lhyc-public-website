import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { WildApricotWidget } from "@/components/wild-apricot-widget";

export const Route = createFileRoute("/calendar-2")({ component: CalendarTestPage });

function CalendarTestPage() {
  return (
    <SiteShell bare>
      <WildApricotWidget path="calendar" title="Club calendar" height={1120} />
    </SiteShell>
  );
}
