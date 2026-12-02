import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/donate")({ component: DonatePage });

const SCRIPT_SRC = "https://app.memberday.com/memberday-survey-embed.js";

function DonationForm() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const mount = document.createElement("div");
    mount.dataset.memberdaySurvey = "donation-form";
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    node.append(mount, script);
    return () => {
      node.replaceChildren();
    };
  }, []);

  return <div ref={host} className="widget-stage" />;
}

function DonatePage() {
  return (
    <SiteShell bare>
      <DonationForm />
    </SiteShell>
  );
}
