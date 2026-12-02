export const MEMBER_SITE = "https://app.memberday.com/";
export const CLUB_SITE = "https://lhycsailing.com";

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
