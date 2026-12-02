import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { MEMBER_SITE, links, nav, publicUrl } from "@/lib/site";

export function SiteShell({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-foam text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-foam/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="shrink-0" onClick={() => setOpen(false)} aria-label="Lake Harriet Yacht Club">
            <img src={publicUrl("/images/lhyc-logo.png")} alt="LHYC" className="h-10 w-auto" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    active
                      ? "rounded-full bg-sand px-3 py-2 text-sm font-medium text-ink"
                      : "rounded-full px-3 py-2 text-sm text-muted hover:text-ink"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={MEMBER_SITE}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-medium text-foam"
            >
              Members
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="border-t border-line px-5 py-3 lg:hidden" aria-label="Mobile">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="block py-3 text-base"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      <main className={bare ? "flex min-h-0 flex-1 flex-col" : undefined}>{children}</main>

      {bare ? null : (
      <footer className="bg-deep text-foam">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl">Lake Harriet Yacht Club</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand">
              Sailboat racing on Lake Harriet in Minneapolis. All volunteer, on the water from early May to late September.
            </p>
          </div>
          <div className="text-sm leading-relaxed">
            <p className="font-medium text-sand">Pavilion</p>
            <p className="mt-2">4135 W Lake Harriet Pkwy</p>
            <p>Minneapolis, MN 55409</p>
            <p className="mt-3">Just east of the Lake Harriet Bandshell</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <a className="underline decoration-brass underline-offset-4" href={links.commodore}>
              commodore@lhycsailing.com
            </a>
            <a className="underline decoration-brass underline-offset-4" href={links.youth}>
              youth@lhycsailing.com
            </a>
            <a className="underline decoration-brass underline-offset-4" href={MEMBER_SITE}>
              Member site
            </a>
            <Link className="underline decoration-brass underline-offset-4" to="/calendar">
              Club calendar
            </Link>
            <Link className="underline decoration-brass underline-offset-4" to="/donate">
              Donate
            </Link>
          </div>
        </div>
      </footer>
      )}
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
  image,
  alt,
  focus = "center",
}: {
  kicker: string;
  title: string;
  lede: string;
  image: string;
  alt: string;
  focus?: "center" | "top";
}) {
  return (
    <section className="relative min-h-[28rem] overflow-hidden bg-deep text-foam">
      <img
        src={image}
        alt={alt}
        className={
          focus === "top"
            ? "absolute inset-0 size-full object-cover object-top"
            : "absolute inset-0 size-full object-cover"
        }
      />
      <div className="hero-scrim absolute inset-0" />
      <div className="relative mx-auto flex min-h-[28rem] max-w-6xl flex-col justify-end px-5 py-14">
        <p className="text-sm tracking-widest text-sand uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foam">{lede}</p>
      </div>
    </section>
  );
}
