import Link from "next/link";
import { Megaphone } from "lucide-react";
import { Container } from "./container";

export function AnnouncementBar() {
  return (
    <div className="bg-deep-ink py-2 text-xs font-medium text-white sm:text-sm">
      <Container className="text-center">
        <Megaphone
          className="mr-1.5 inline-block size-3.5 -translate-y-px align-middle text-heritage-yellow"
          aria-hidden
        />
        Planning a festive swim? View our{" "}
        <Link href="/timetable#christmas-timetable" className="font-semibold underline underline-offset-2 hover:text-pool-blue">
          Christmas holiday timetable
        </Link>{" "}
        — 23 December 2026–5 January 2027.
      </Container>
    </div>
  );
}
