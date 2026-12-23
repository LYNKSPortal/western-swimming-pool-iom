export type PoolName = "Main Pool" | "Leisure Pool";

export const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type Weekday = (typeof weekdays)[number];

/** Flat, client-safe shape for a single timetable session, however it was sourced. */
export type TimetableSession = {
  id: string;
  pool: PoolName;
  day: Weekday;
  label: string;
  start: string;
  end: string;
};

export type TimetableNotice = {
  text: string;
  href?: string;
};

export type HolidayDay = {
  date: string;
  occasion?: string;
  hours: { main: string; leisure: string; end: string } | null;
  notice?: string;
};

export const christmasTimetable: HolidayDay[] = [
  { date: "2026-12-23", hours: { main: "07:00", leisure: "10:00", end: "14:00" }, notice: "No lane swimming between 08:30–10:00 and 11:00–12:30." },
  { date: "2026-12-24", occasion: "Christmas Eve", hours: { main: "10:00", leisure: "10:00", end: "12:00" } },
  { date: "2026-12-25", occasion: "Christmas Day", hours: null },
  { date: "2026-12-26", occasion: "Boxing Day", hours: null },
  { date: "2026-12-27", hours: { main: "10:00", leisure: "10:00", end: "14:00" } },
  { date: "2026-12-28", hours: null },
  { date: "2026-12-29", hours: { main: "08:00", leisure: "10:00", end: "14:00" } },
  { date: "2026-12-30", hours: { main: "08:00", leisure: "10:00", end: "14:00" } },
  { date: "2026-12-31", occasion: "New Year's Eve", hours: { main: "10:00", leisure: "10:00", end: "14:00" } },
  { date: "2027-01-01", occasion: "New Year's Day", hours: null },
  { date: "2027-01-02", hours: { main: "10:00", leisure: "10:00", end: "14:00" } },
  { date: "2027-01-03", hours: { main: "10:00", leisure: "10:00", end: "14:00" } },
  { date: "2027-01-04", hours: { main: "10:00", leisure: "10:00", end: "14:00" } },
  { date: "2027-01-05", hours: { main: "07:00", leisure: "10:00", end: "16:00" } },
];

export const timetableNotices: TimetableNotice[] = [
  { text: "This timetable is valid 02/11/2026–22/12/2026." },
  { text: "The pool is closed on bank holidays." },
  { text: "All times are subject to change at management's discretion." },
  { text: "The Main Pool has 6 lanes." },
  { text: "The Leisure Pool is warmer and suitable for babies and small children." },
  {
    text: "Please check our social media pages for any last-minute changes to sessions.",
    href: "https://www.facebook.com/WesternSwimmingPool",
  },
];
