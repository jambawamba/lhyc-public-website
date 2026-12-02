import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/weather")({ component: WeatherPage });

const STATION = "https://ambientweather.net/dashboard/a2d27b9a3e784fa5c90c101880620631";

function WeatherPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-sm tracking-widest text-brass uppercase">Lake Harriet</p>
        <h1 className="mt-2 font-display text-5xl">Weather</h1>
        <p className="mt-3 max-w-xl text-muted">
          Live conditions from the club station. Wind, temperature, and the day’s forecast for Minneapolis.
        </p>
        <div className="mt-8 overflow-hidden border border-line">
          <iframe title="Lake Harriet weather station" src={STATION} className="h-[75vh] w-full border-0" />
        </div>
        <p className="mt-4 text-sm">
          <a className="font-medium underline decoration-brass underline-offset-4" href={STATION}>
            Open the station in a new tab
          </a>
        </p>
      </section>
    </SiteShell>
  );
}
