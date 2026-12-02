import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/calendar")({ component: CalendarPage });

const WIDGET_SRC = "https://memberday-events-v2.web.app/embed.js";
const WIDGET_ID = "07wtlDxRYACHdyfZFguE";

function EventWidget() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.dataset.widgetId = WIDGET_ID;
    node.appendChild(script);
    return () => {
      node.replaceChildren();
    };
  }, []);

  return <div ref={host} className="widget-stage" />;
}

function CalendarPage() {
  return (
    <SiteShell bare>
      <EventWidget />
    </SiteShell>
  );
}
