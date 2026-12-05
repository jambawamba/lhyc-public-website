export const MEMBER_SITE = "https://app.memberday.com/";

/** Root-absolute in dev, repo-prefixed on GitHub Pages. */
export function publicUrl(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\//, "")}`;
}

export const links = {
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
  { to: "/calendar-2", label: "Calendar 2" },
  { to: "/files", label: "Files" },
  { to: "/membership-2", label: "Membership 2" },
  { to: "/donate", label: "Donate" },
  { to: "/donate-2", label: "Donate 2" },
  { to: "/board", label: "Board Members" },
  { to: "/visit", label: "Visit" },
  { to: "/membership", label: "Membership" },
  { to: "/webcam", label: "Webcam" },
] as const;
