import { CalendarDays, AlertTriangle } from "lucide-react";
import { christmasTimetable } from "@/lib/data/timetable";

export function ChristmasTimetable() {
  return (
    <section id="christmas-timetable" aria-labelledby="christmas-heading" className="scroll-mt-28 overflow-hidden rounded-2xl border border-heritage-yellow/50 bg-white shadow-sm">
      <div className="bg-deep-ink p-6 text-white sm:p-8">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-heritage-yellow">
          <CalendarDays className="size-5" aria-hidden /> 23 December 2026 – 5 January 2027
        </p>
        <h2 id="christmas-heading" className="font-display text-2xl font-bold sm:text-3xl">Christmas holiday timetable</h2>
        <p className="mt-3 text-sm text-white/80">Western Swimming Pool · These holiday opening times replace the regular weekly timetable during this period.</p>
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
        {christmasTimetable.map(({ date, occasion, hours, notice }) => (
          <article key={date} className={`rounded-xl border p-4 ${hours ? "border-border bg-ice-blue/40" : "border-western-red/20 bg-western-red/5"}`}>
            <h3 className="font-display font-bold text-deep-ink">
              <time dateTime={date}>{new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Isle_of_Man" })}</time>
            </h3>
            {occasion ? <p className="mt-1 text-sm text-muted-foreground">{occasion}</p> : null}
            {hours ? (
              <dl className="mt-3 space-y-2 text-sm text-deep-ink">
                <div className="flex justify-between gap-3"><dt>Main Pool</dt><dd className="font-semibold tabular-nums">{hours.main}–{hours.end}</dd></div>
                <div className="flex justify-between gap-3"><dt>Leisure Pool</dt><dd className="font-semibold tabular-nums">{hours.leisure}–{hours.end}</dd></div>
              </dl>
            ) : <p className="mt-3 font-bold text-western-red">Closed</p>}
            {notice ? <p className="mt-3 text-sm font-semibold text-western-red">{notice}</p> : null}
          </article>
        ))}
        <article className="rounded-xl border border-border bg-ice-blue/40 p-4">
          <h3 className="font-display font-bold text-deep-ink"><time dateTime="2027-01-06">Wednesday 6 January</time></h3>
          <p className="mt-3 text-sm text-deep-ink">Open as normal – see January timetable.</p>
        </article>
      </div>
      <div className="space-y-3 border-t border-border bg-heritage-yellow/15 p-6 text-sm text-deep-ink sm:px-8">
        <p><strong>Swimming sessions:</strong> From 10:00 each open day, half the pool will be dedicated to lane swimming and half the pool to a fun session. On 23 December, the lane-swimming restrictions above apply.</p>
        <p className="flex items-start gap-2"><AlertTriangle className="size-4 shrink-0 mt-0.5 text-western-red" aria-hidden />All times are subject to change at the discretion of the Management.</p>
      </div>
    </section>
  );
}
