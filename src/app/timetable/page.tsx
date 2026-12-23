import type { Metadata } from "next";
import { AlertTriangle, Info } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { ChristmasTimetable } from "@/components/timetable/christmas-timetable";
import { TimetableInteractive } from "@/components/timetable/timetable-interactive";
import { timetableNotices, weekdays, type PoolName } from "@/lib/data/timetable";
import { formatTime } from "@/lib/timetable-utils";
import { listTimetableSessions } from "@/lib/db/timetable";

export const metadata: Metadata = {
  title: "Swimming Timetable",
  description:
    "Public swimming timetable for the Main Pool and Leisure Pool at Western Swimming Pool, Peel, Isle of Man.",
};

export const dynamic = "force-dynamic";

const pools: PoolName[] = ["Main Pool", "Leisure Pool"];

export default async function TimetablePage() {
  const sessions = await listTimetableSessions();

  return (
    <>
      <PageHero
        eyebrow="Timetable"
        title="Public swimming timetable"
        description="Choose a pool and a day to see session times."
        image="/images/hero-wide-pool.jpg"
        imageAlt="Wide angle of the main swimming pool"
      />
      <Breadcrumbs items={[{ label: "Timetable" }]} />

      <Container className="flex flex-col gap-10 py-16">
        <ChristmasTimetable />

        <h2 className="font-display text-2xl font-bold text-deep-ink">Regular weekly timetable (outside the Christmas holiday period)</h2>
        <p className="text-sm text-muted-foreground">The weekly schedule below was published for 2 November–22 December 2026. For 23 December–5 January, use the holiday timetable above. Normal opening resumes on 6 January; please check the January timetable before travelling.</p>

        <div className="flex flex-col gap-4 rounded-2xl border border-heritage-yellow/50 bg-heritage-yellow/15 p-5 text-sm text-deep-ink sm:flex-row sm:items-start sm:gap-3">
          <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-0">
            <AlertTriangle className="size-5 shrink-0 text-western-red" />
            <span className="font-bold uppercase tracking-wide text-xs text-western-red sm:hidden">
              Good to know
            </span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {timetableNotices.map((notice) => (
              <li key={notice.text} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-western-red/60" aria-hidden />
                <span>
                  {notice.href ? (
                    <a
                      href={notice.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-western-red"
                    >
                      {notice.text}
                    </a>
                  ) : (
                    notice.text
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <TimetableInteractive sessions={sessions} />

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-bold text-deep-ink">
            Full week at a glance
          </h2>
          <div className="flex flex-col gap-10">
            {pools.map((pool) => (
              <div key={pool}>
                <h3 className="mb-3 font-display text-lg font-bold text-pool-blue-dark">{pool}</h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                  {weekdays.map((day) => {
                    const daySessions = sessions.filter((s) => s.pool === pool && s.day === day);
                    return (
                      <div key={day} className="flex flex-col gap-2 rounded-xl bg-ice-blue/60 p-3">
                        <span className="text-xs font-bold uppercase tracking-wide text-deep-ink/70">
                          {day.slice(0, 3)}
                        </span>
                        {daySessions.length > 0 ? (
                          daySessions.map((session) => (
                            <span
                              key={session.id}
                              className="rounded-lg bg-white px-2 py-1 text-xs font-semibold text-deep-ink shadow-sm"
                            >
                              {formatTime(session.start)}&ndash;{formatTime(session.end)}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-muted-foreground">Closed</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex items-start gap-3 rounded-2xl border border-border bg-white p-5 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-5 shrink-0 text-pool-blue-dark" />
          <p>
            Timetables are updated regularly for school holidays, half-terms and special events,
            this page reflects the most recently published schedule. If anything looks unclear or
            out of date, please call us on 01624 842525 to confirm before you travel.
          </p>
        </div>
      </Container>
    </>
  );
}
