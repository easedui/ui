import { how, queue } from "./content";
import { COLUMN, formatPlace, LABEL, Mark, Reveal, TITLE } from "./kit";

/**
 * How the line moves, shown rather than told: a sample person's referrals a week in, in a full
 * frame, titled as theirs so it never stands in for the template's own Your place page. Their place, their link, the totals, and every friend who joined from it with how
 * far each one moved them. Every number is counted from `how.friends`: a confirmed friend moves
 * the place up `queue.credit`, never past #1, and one who hasn't confirmed moves nothing.
 */

/** Each friend with the places they moved the sample person and the place after. */
const ROWS = how.friends.reduce<{ name: string; joined: string; via: string; confirmed: boolean; moved: number; after: number }[]>((rows, f) => {
  const before = rows.at(-1)?.after ?? how.joinedAt;
  const after = f.confirmed ? Math.max(1, before - queue.credit) : before;
  return [...rows, { ...f, moved: before - after, after }];
}, []);
const PLACE = ROWS.at(-1)?.after ?? how.joinedAt;
const CONFIRMED = how.friends.filter((f) => f.confirmed).length;
const TO_GO = Math.max(0, PLACE - how.wave);

const STATS = [
  { label: how.stats.place, value: formatPlace(PLACE), note: how.stats.from(formatPlace(how.joinedAt)), brand: true },
  { label: how.stats.friends, value: String(how.friends.length), note: how.stats.confirmed(CONFIRMED) },
  { label: how.stats.moved, value: String(how.joinedAt - PLACE), note: how.stats.per(queue.credit) },
  { label: how.stats.wave, value: String(TO_GO), note: how.stats.toGo(TO_GO, formatPlace(how.wave)) },
];

export function How() {
  return (
    <section aria-labelledby="how-title" className={`${COLUMN} flex flex-col gap-group py-section`}>
      <Reveal className="grid gap-pad-md lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-group-lg">
        <div className="flex flex-col gap-pad-sm">
          <p className={LABEL}>{how.label}</p>
          <h2 id="how-title" className={TITLE}>
            {how.title}
          </h2>
        </div>
        <p className="max-w-xl text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{how.lead}</p>
      </Reveal>
      <Reveal index={1}>
        <figure className="flex flex-col gap-pad-sm">
          <div className="min-w-0 overflow-hidden rounded-surface bg-surface shadow-floating">
            <Top />
            <div className="flex flex-col gap-pad-md p-pad-base sm:p-pad-lg">
              <Head />
              <Stats />
              <Friends />
            </div>
          </div>
          <figcaption className="text-ui-sm text-text-muted">{how.caption}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

/** The page's own top bar: the mark and the signed-in sample person. */
function Top() {
  return (
    <div className="flex items-center justify-between gap-pad-base border-b border-line-subtle px-pad-base py-2.5 sm:px-pad-lg">
      <span className="flex items-center gap-2 text-ui-sm font-semibold tracking-display text-text">
        <Mark className="size-4 text-brand" />
        {how.page}
      </span>
      <span className="flex items-center gap-2 text-ui-sm text-text-secondary">
        {how.person.name}
        <span aria-hidden className="grid size-7 place-items-center rounded-full bg-brand-subtle font-mono text-ui-2xs text-brand-text">
          {how.person.initials}
        </span>
      </span>
    </div>
  );
}

/** The link, as the page shows it. A picture of the button: the template's own copy lives in the hero. */
function Head() {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex h-control-md min-w-0 flex-1 items-center rounded-control border border-line bg-bg px-3 font-mono text-ui-sm text-text sm:max-w-md">
        <span className="truncate">{how.link}</span>
      </span>
      <span aria-hidden className="inline-flex h-control-md shrink-0 items-center rounded-control bg-brand px-3.5 text-ui-sm font-medium text-text-on-brand">
        {how.copy}
      </span>
    </div>
  );
}

/** The totals, one cell each, the place first and in the brand. */
function Stats() {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-panel border border-line-subtle md:grid-cols-4">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`flex min-w-0 flex-col gap-1 p-pad-base ${s.brand ? "bg-brand-subtle" : ""} ${i % 2 ? "border-s border-line-subtle" : ""} ${i > 1 ? "max-md:border-t max-md:border-line-subtle" : ""} ${i === 2 ? "md:border-s md:border-line-subtle" : ""}`}
        >
          <dt className={`text-ui-sm ${s.brand ? "text-brand-text" : "text-text-muted"}`}>{s.label}</dt>
          <dd className="font-serif text-display-2xl leading-none tracking-display text-text tabular-nums sm:text-display-3xl">{s.value}</dd>
          <dd className="text-ui-sm text-text-secondary">{s.note}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Every friend in the order they joined, what they moved and where it left the place. */
function Friends() {
  const { columns } = how.table;
  const head = "py-2 pe-pad-sm text-left text-ui-sm font-normal text-text-muted";
  const cell = "py-2.5 pe-pad-sm text-ui-md tabular-nums";
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">{how.table.caption}</caption>
      <thead>
        <tr className="border-b border-line">
          <th scope="col" className={head}>
            {columns.friend}
          </th>
          <th scope="col" className={`${head} max-md:hidden`}>
            {columns.joined}
          </th>
          <th scope="col" className={`${head} max-lg:hidden`}>
            {columns.via}
          </th>
          <th scope="col" className={head}>
            <span className="max-sm:sr-only">{columns.status}</span>
          </th>
          <th scope="col" className={`${head} text-right`}>
            {columns.moved}
          </th>
          <th scope="col" className={`${head} pe-0 text-right`}>
            {columns.place}
          </th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.name} className="border-b border-line-subtle last:border-0">
            <th scope="row" className={`${cell} text-left font-normal text-text`}>
              {r.name}
            </th>
            <td className={`${cell} text-text-secondary max-md:hidden`}>{r.joined}</td>
            <td className={`${cell} text-text-secondary max-lg:hidden`}>{r.via}</td>
            <td className={cell}>
              <span className={`inline-flex items-center gap-1.5 text-ui-sm ${r.confirmed ? "text-text" : "text-text-muted"}`}>
                <span aria-hidden className={`size-1.5 rounded-full ${r.confirmed ? "bg-brand" : "shadow-[inset_0_0_0_1px_var(--eased-line-strong)]"}`} />
                <span className="max-sm:sr-only">{r.confirmed ? how.table.confirmed : how.table.waiting}</span>
              </span>
            </td>
            <td className={`${cell} text-right ${r.moved ? "text-text" : "text-text-muted"}`}>{r.moved ? `+${r.moved}` : "0"}</td>
            <td className={`${cell} pe-0 text-right font-medium text-text`}>{formatPlace(r.after)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
