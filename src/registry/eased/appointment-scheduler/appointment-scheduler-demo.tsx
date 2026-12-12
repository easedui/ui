"use client";

import { clinicHours, providerBusy, providers, visitTypes } from "../_primitives/fixtures/health";
import { daysFromNow } from "../_primitives/fixtures/shared";
import { DemoFrame } from "../lib/demo-frame";
import { AppointmentScheduler } from "./appointment-scheduler";

const BOOKABLE = providers.filter((p) => p.id in providerBusy);
/** Mon 19 – Fri 23 Oct at midnight, clinic time. */
const DAYS = [1, 2, 3, 4, 5].map((d) => daysFromNow(d, 0, 0));

/** Booking Elena's lipid follow-up at Willow Health: pick a clinician, a day and a time. */
export function AppointmentSchedulerDemo() {
  return (
    <DemoFrame>
      <AppointmentScheduler
        className="flex-1"
        title="Book a visit"
        providers={BOOKABLE}
        busy={providerBusy}
        days={DAYS}
        hours={clinicHours}
        visit={visitTypes[0]}
        onBook={() => new Promise((r) => setTimeout(r, 700))}
      />
    </DemoFrame>
  );
}
