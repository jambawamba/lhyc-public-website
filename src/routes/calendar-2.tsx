import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/calendar-2")({ component: CalendarTestPage });

const CLUB = "https://www.lhycsailing.com";
const COOKIE_SCRIPT = `${CLUB}/Common/EnableCookies.js`;

function enableCookies() {
  const enable = (window as Window & { tryToEnableWACookies?: (url: string) => void }).tryToEnableWACookies;
  enable?.(CLUB);
}

function CalendarTestPage() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = COOKIE_SCRIPT;
    script.async = true;
    script.onload = () => enableCookies();
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <SiteShell bare>
      <div className="widget-stage">
        <iframe
          title="Club calendar"
          src={`${CLUB}/widget/calendar`}
          className="calendar-frame border-0"
          onLoad={enableCookies}
        />
      </div>
    </SiteShell>
  );
}
