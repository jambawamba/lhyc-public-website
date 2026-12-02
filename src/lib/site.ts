export const MEMBER_SITE = "https://app.memberday.com/";
export const CLUB_SITE = "https://lhycsailing.com";

/** Root-absolute in dev, repo-prefixed on GitHub Pages. */
export function publicUrl(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\//, "")}`;
}

export const links = {
  join: `${CLUB_SITE}/membership`,
  webcam: "/webcam",
  weather: "/weather",
  donate: "/donate",
  commodore: "mailto:commodore@lhycsailing.com",
  youth: "mailto:youth@lhycsailing.com",
} as const;

export const nav = [
  { to: "/racing", label: "Racing" },
  { to: "/youth", label: "Youth" },
  { to: "/adaptive", label: "Adaptive" },
  { to: "/calendar", label: "Calendar" },
  { to: "/files", label: "Files" },
  { to: "/membership", label: "Membership" },
  { to: "/donate", label: "Donate" },
  { to: "/webcam", label: "Webcam" },
  { to: "/visit", label: "Visit" },
] as const;
