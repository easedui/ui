/**
 * The arithmetic behind every number the template shows: what a gift pays for, how full each
 * jar in the hero is, what the appeal reads after your gift, how many days it has left and the
 * spending split. Plain functions of the content, with no imports, so the tests run them as
 * they are (scripts/nonprofit-giving.test.mjs) and editing a unit cost or an amount in
 * content.ts keeps every sentence true.
 */

export type Frequency = "once" | "monthly";

/** What one unit of help costs and what it is called: a household filter for a year, £15. */
export type Unit = { cost: number; one: string; many: string };

/** A frequency's amounts: the slider's range and step, where it rests, and the presets. */
export type Range = { min: number; max: number; step: number; rest: number; presets: readonly number[] };

/** The sum a gift comes to in a year: a monthly gift twelve times over. */
export const yearly = (amount: number, frequency: Frequency) => (frequency === "monthly" ? amount * 12 : amount);

/** Whole units a gift pays for in a year. Amounts are whole pounds, so this never rounds a float. */
export const unitsFor = (amount: number, frequency: Frequency, unit: Unit) => Math.floor(yearly(amount, frequency) / unit.cost);

/** What is left over toward the next unit, in pounds. */
export const remainderFor = (amount: number, frequency: Frequency, unit: Unit) => yearly(amount, frequency) % unit.cost;

/** "1 family", "3 families". */
export const countOf = (n: number, unit: Unit) => `${n.toLocaleString("en-GB")} ${n === 1 ? unit.one : unit.many}`;

/** The unit's noun alone, singular at exactly one. */
export const nounOf = (n: number, unit: Unit) => (n === 1 ? unit.one : unit.many);

/** An amount pulled into a frequency's slider range and onto its step. */
export function onRange(amount: number, range: Range) {
  const stepped = range.min + Math.round((amount - range.min) / range.step) * range.step;
  return Math.min(range.max, Math.max(range.min, stepped));
}

/** A typed amount as whole pounds, or null when it is not one: "45", "£45", "1,000" and "45.00" read; "45.5" and "" do not. */
export function parseAmount(text: string) {
  const clean = text.replace(/[£,\s]/g, "").replace(/\.0+$/, "");
  if (!/^\d{1,6}$/.test(clean)) return null;
  const n = Number(clean);
  return n > 0 ? n : null;
}

/**
 * How full each of the hero's jars is, 0 to 1, one jar per unit: whole jars for the units the
 * gift pays for, one part-filled by the remainder, the rest empty. Past the last jar the gift
 * still counts; the hero says how many more in words.
 */
export function jarFills(amount: number, frequency: Frequency, unit: Unit, jars: number) {
  const filled = yearly(amount, frequency) / unit.cost;
  return Array.from({ length: jars }, (_, i) => Math.min(1, Math.max(0, filled - i)));
}

/** The appeal in units: funded so far, and with your gift added to the pot. */
export function appealAfter(raised: number, gift: number, unit: Unit, target: number) {
  return {
    before: Math.min(target, Math.floor(raised / unit.cost)),
    after: Math.min(target, Math.floor((raised + gift) / unit.cost)),
  };
}

const DAY = 86_400_000;

/** Today's date in a time zone, as a UTC midnight timestamp, so days can be counted without DST. */
function todayIn(timeZone: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return Date.UTC(get("year"), get("month") - 1, get("day"));
}

const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/**
 * Whole calendar days from today to the closing day, both in the appeal's own time zone, so a
 * reader in another zone and a DST change see the same count. 0 is the last day; below 0 the
 * appeal has closed.
 */
export function daysLeft(closes: string, timeZone: string, now: Date) {
  const [y, m, d] = closes.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - todayIn(timeZone, now)) / DAY);
}

/**
 * The appeal's closing day as `YYYY-MM-DD`. With `rolling` set (the sample's demo mode) it is
 * always that many days after today, so a preview never reaches its closed state by itself;
 * without it, the fixed `closes` date.
 */
export function closingDay(closes: string, rolling: number | null, timeZone: string, now: Date) {
  return rolling === null ? closes : iso(todayIn(timeZone, now) + rolling * DAY);
}

/**
 * The next date a monthly rule falls on, today included: the `nth` (1-4) `weekday` (0 Sunday to
 * 6 Saturday) of the month, in the time zone, as `YYYY-MM-DD`.
 */
export function nextMonthly(nth: number, weekday: number, timeZone: string, now: Date) {
  const today = todayIn(timeZone, now);
  const at = (year: number, month: number) => {
    const first = new Date(Date.UTC(year, month, 1)).getUTCDay();
    return Date.UTC(year, month, 1 + ((weekday - first + 7) % 7) + (nth - 1) * 7);
  };
  const d = new Date(today);
  const thisMonth = at(d.getUTCFullYear(), d.getUTCMonth());
  return iso(thisMonth >= today ? thisMonth : at(d.getUTCFullYear(), d.getUTCMonth() + 1));
}

/** The sum the hero shows: the yearly amount, the whole units it pays for and what is left over. */
export function sumOf(amount: number, frequency: Frequency, unit: Unit) {
  return { yearly: yearly(amount, frequency), units: unitsFor(amount, frequency, unit), rest: remainderFor(amount, frequency, unit) };
}

/**
 * Whole percentages that always sum to `total`: each share floored, then the points left over
 * go to the largest remainders (ties to the earlier entry).
 */
export function largestRemainder(values: readonly number[], total = 100) {
  const sum = values.reduce((a, b) => a + b, 0);
  if (sum <= 0) return values.map(() => 0);
  const exact = values.map((v) => (v / sum) * total);
  const floors = exact.map(Math.floor);
  let left = total - floors.reduce((a, b) => a + b, 0);
  const order = exact.map((e, i) => ({ i, r: e - Math.floor(e) })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (const { i } of order) {
    if (left <= 0) break;
    floors[i] += 1;
    left -= 1;
  }
  return floors;
}
