import { christmasTimetable, weekdays, type PoolName, type TimetableSession } from "@/lib/data/timetable";

export type UpcomingSession = TimetableSession & {
  isToday: boolean;
  daysAway: number;
};

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/**
 * Returns the next N upcoming public swim sessions across both pools,
 * relative to the given date (defaults to now), from a flat list of
 * sessions (e.g. fetched from the database). Pure function so it can be
 * safely called from a Client Component using the browser's current time.
 */
export function getUpcomingSessions(
  sessions: TimetableSession[],
  limit = 4,
  now: Date = new Date()
): UpcomingSession[] {
  const jsDay = now.getDay(); // 0 = Sunday
  const todayIndex = (jsDay + 6) % 7; // convert so Monday = 0
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const all: UpcomingSession[] = [];

  for (let offset = 0; offset < 8; offset++) {
    const dayIndex = (todayIndex + offset) % 7;
    const day = weekdays[dayIndex];

    const date = new Date(now);
    date.setDate(date.getDate() + offset);
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const holiday = christmasTimetable.find((entry) => entry.date === dateKey);
    const daySessions: TimetableSession[] = holiday
      ? holiday.hours
        ? (["Main Pool", "Leisure Pool"] as PoolName[]).map((pool) => ({
            id: `${dateKey}-${pool}`,
            pool,
            day,
            label: "Holiday swimming",
            start: pool === "Main Pool" ? holiday.hours!.main : holiday.hours!.leisure,
            end: holiday.hours!.end,
          }))
        : []
      : sessions.filter((session) => session.day === day);

    for (const session of daySessions) {
      if (offset === 0 && toMinutes(session.end) <= nowMinutes) continue;
      all.push({ ...session, isToday: offset === 0, daysAway: offset });
    }
  }

  all.sort((a, b) => {
    if (a.daysAway !== b.daysAway) return a.daysAway - b.daysAway;
    return toMinutes(a.start) - toMinutes(b.start);
  });

  return all.slice(0, limit);
}

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}${period}` : `${hour12}:${m.toString().padStart(2, "0")}${period}`;
}
