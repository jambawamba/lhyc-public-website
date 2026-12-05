import { useEffect } from "react";

const CLUB = "https://www.lhycsailing.com";
const COOKIE_SCRIPT = `${CLUB}/Common/EnableCookies.js`;

function enableCookies() {
  const enable = (window as Window & { tryToEnableWACookies?: (url: string) => void }).tryToEnableWACookies;
  enable?.(CLUB);
}

export function WildApricotWidget({
  path,
  title,
  height,
}: {
  path: "calendar" | "membership" | "donation";
  title: string;
  height: number;
}) {
  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${COOKIE_SCRIPT}"]`);
    if (existing) {
      enableCookies();
      return;
    }
    const script = document.createElement("script");
    script.src = COOKIE_SCRIPT;
    script.async = true;
    script.onload = () => enableCookies();
    document.body.appendChild(script);
  }, []);

  return (
    <div className="widget-stage items-center px-4 py-8">
      <iframe
        title={title}
        src={`${CLUB}/widget/${path}`}
        className="wa-frame border-0"
        style={{ height }}
        onLoad={enableCookies}
      />
      <p className="mt-3 text-center text-[11px] tracking-wide text-muted uppercase">
        Powered by Wild Apricot{" "}
        <a
          className="underline decoration-brass underline-offset-2"
          href="http://www.wildapricot.com/features"
          target="_blank"
          rel="noreferrer"
        >
          Membership Software
        </a>
      </p>
    </div>
  );
}
