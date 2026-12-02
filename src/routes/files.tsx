import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/files")({ component: FilesPage });

const FRAME_ID = "md-files-a7vdLT6sMs6EVAlZzc29";

function FilesWidget() {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      const data = event.data as { type?: string; height?: number; pinToViewport?: boolean } | null;
      if (!data || data.type !== "memberday-files-widget-resize") return;
      const node = frame.current;
      if (!node || !data.height) return;
      const floor = node.parentElement?.clientHeight ?? window.innerHeight;
      node.style.height = `${Math.max(floor, data.height)}px`;
      if (data.pinToViewport) node.scrollIntoView({ block: "nearest" });
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="widget-stage">
      <iframe
        ref={frame}
        id={FRAME_ID}
        title="Club files"
        src="https://files-widget.memberday.com/?id=a7vdLT6sMs6EVAlZzc29"
        width="100%"
        height={600}
        className="w-full border-0"
      />
    </div>
  );
}

function FilesPage() {
  return (
    <SiteShell bare>
      <FilesWidget />
    </SiteShell>
  );
}
