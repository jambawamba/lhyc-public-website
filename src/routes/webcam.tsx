import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/webcam")({ component: WebcamPage });

const LIVE = "https://lhycwebcam.s3.us-east-2.amazonaws.com/webcamupper.jpg";
const DOCK = "https://lhycsailing.com/Resources/Webcam5.jpg";
const YESTERDAY = "https://dq9qbpczljzqn.cloudfront.net/yesterday.mp4";
const YESTERDAY_HI = "https://dq9qbpczljzqn.cloudfront.net/yesterday_hires.mp4";

function RefreshingImage({ src, alt }: { src: string; alt: string }) {
  const [url, setUrl] = useState(src);

  useEffect(() => {
    const id = window.setInterval(() => {
      setUrl(`${src}?${Date.now()}`);
    }, 30_000);
    return () => window.clearInterval(id);
  }, [src]);

  return <img src={url} alt={alt} className="w-full bg-deep" />;
}

function WebcamPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-sm tracking-widest text-brass uppercase">Lake Harriet</p>
        <h1 className="mt-2 font-display text-5xl">Webcam</h1>
        <p className="mt-3 max-w-xl text-muted">
          A look at the lake from the club. The picture refreshes every 30 seconds.
        </p>
        <div className="mt-8 overflow-hidden border border-line">
          <RefreshingImage src={LIVE} alt="Live view of Lake Harriet" />
        </div>
        <div className="mt-6 overflow-hidden border border-line">
          <RefreshingImage src={DOCK} alt="Second view from the Lake Harriet webcam" />
        </div>
        <p className="mt-6 text-sm leading-relaxed">
          A video recap of{" "}
          <a className="font-medium underline decoration-brass underline-offset-4" href={YESTERDAY}>
            yesterday at the lake
          </a>{" "}
          is available, or the{" "}
          <a className="font-medium underline decoration-brass underline-offset-4" href={YESTERDAY_HI}>
            high-resolution version
          </a>
          .
        </p>
      </section>
    </SiteShell>
  );
}
