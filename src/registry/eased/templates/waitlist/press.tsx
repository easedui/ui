"use client";

import { useEffect, useRef, useState } from "react";
import { useCopy } from "../../_primitives/copy/copy";
import { Button } from "../../button/button";
import { pressKit } from "./content";
import { COLUMN, LABEL, PageHead, Reveal, Wordmark } from "./kit";

/**
 * The press kit: the wordmark on the three grounds it may sit on, the colours with a copy for
 * each value, the paragraph about Wendle, the downloads and who to write to. The downloads
 * point at "#" until you upload your files (README, "Before you ship").
 */
export function PressKit() {
  return (
    <div className={`${COLUMN} flex flex-col gap-section pt-group pb-section`}>
      <PageHead label={pressKit.label} title={pressKit.title} lead={pressKit.lead} />
      <Marks />
      <Colours />
      <div className="grid gap-group lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-group-lg">
        <About />
        <Downloads />
      </div>
    </div>
  );
}

const H2 = "font-display text-display-3xl font-semibold tracking-display text-balance text-text";

/** The brand's colours by id, so the tiles show the mark in them whatever the page's theme. */
const HEX = Object.fromEntries(pressKit.colours.swatches.map((s) => [s.id, s.hex]));
const GROUND: Record<string, string> = { field: HEX.vermilion, paper: HEX.paper, ink: HEX.ink };
const INK: Record<string, string> = { field: HEX.ink, paper: HEX.ink, ink: HEX.paper };

/** The field's week, still, in the brand's colours: each day's top edge, the fifth yours. */
const WEEK = ["34%", "25%", "41%", "29%", "17%", "38%", "47%"];

/**
 * The downloads have no files behind them in the sample: pressing one says "Sample asset" for a
 * moment where its size was, and says so to screen readers, instead of jumping the page to "#".
 */
function useSample() {
  const [shown, setShown] = useState<string | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const show = (id: string) => {
    setShown(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(null), 1600);
  };
  return { shown, show };
}

function Marks() {
  const { mark } = pressKit;
  const sample = useSample();
  return (
    <section aria-labelledby="marks-title" className="flex flex-col gap-pad-lg">
      <Reveal className="flex max-w-2xl flex-col gap-pad-sm">
        <h2 id="marks-title" className={H2}>
          {mark.title}
        </h2>
        <p className="text-ui-md text-pretty text-text-secondary">{mark.body}</p>
      </Reveal>
      <ul className="grid gap-pad-base sm:grid-cols-3">
        {mark.tiles.map((t, i) => (
          <li key={t.id}>
            <Reveal index={i} className="flex flex-col gap-in">
              <div
                className="relative isolate grid aspect-[4/3] place-items-center overflow-hidden rounded-surface border border-line-subtle"
                style={{ backgroundColor: GROUND[t.id], color: INK[t.id] }}
              >
                {t.id === "field" && (
                  <span aria-hidden className="absolute inset-0 flex gap-[1.6%] px-[1.6%]">
                    {WEEK.map((top, d) => (
                      <span key={top} className="relative flex-1">
                        <span className="absolute inset-x-0 -bottom-4 rounded-t-full" style={{ top, backgroundColor: d === 4 ? HEX.cream : pressKit.colours.fieldBar }} />
                      </span>
                    ))}
                  </span>
                )}
                <Wordmark className="relative text-display-3xl" markClassName="size-9" />
              </div>
              <div className="flex items-center justify-between gap-pad-sm">
                <span className="text-ui text-text-secondary">{t.label}</span>
                <button
                  type="button"
                  onClick={() => sample.show(t.id)}
                  className="focus-ring -me-2 inline-flex min-h-11 cursor-pointer items-center rounded-control px-2 text-ui font-medium text-brand-text hover-fine:bg-surface-hover"
                >
                  {sample.shown === t.id ? pressKit.assets.sample : mark.download}
                  <span className="sr-only">, {t.label}</span>
                </button>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {sample.shown ? pressKit.assets.sample : ""}
      </p>
    </section>
  );
}

function Colours() {
  const { colours } = pressKit;
  const [said, setSaid] = useState("");
  return (
    <section aria-labelledby="colours-title" className="flex flex-col gap-pad-lg">
      <Reveal>
        <h2 id="colours-title" className={H2}>
          {colours.title}
        </h2>
      </Reveal>
      <ul className="grid grid-cols-2 gap-pad-base md:grid-cols-5">
        {colours.swatches.map((s, i) => (
          <li key={s.id}>
            <Reveal index={i} className="flex flex-col gap-pad-sm">
              <span aria-hidden className="block aspect-[3/4] rounded-panel border border-line-subtle" style={{ backgroundColor: s.hex }} />
              <Swatch name={s.name} hex={s.hex} note={s.note} onCopied={() => setSaid(`${s.name} ${s.hex} ${colours.copied.toLowerCase()}`)} />
            </Reveal>
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {said}
      </p>
    </section>
  );
}

function Swatch({ name, hex, note, onCopied }: { name: string; hex: string; note: string; onCopied: () => void }) {
  const { copied, copy } = useCopy(hex, { onCopy: onCopied });
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2">
      <div className="flex min-w-0 flex-col">
        <span className="text-ui font-medium text-text">{name}</span>
        <span className="font-mono text-ui-sm text-text-secondary">{hex}</span>
        <span className="text-ui-sm text-pretty text-text-muted">{note}</span>
      </div>
      <Button size="sm" variant="ghost" edge="end" hitArea aria-label={`${pressKit.colours.copy} ${name}`} onClick={() => void copy()}>
        {copied ? pressKit.colours.copied : pressKit.colours.copy}
      </Button>
    </div>
  );
}

function About() {
  const { boilerplate, contact } = pressKit;
  const { copied, copy } = useCopy(boilerplate.text);
  return (
    <section aria-labelledby="about-title" className="flex flex-col gap-pad-md">
      <Reveal className="flex flex-col gap-pad-md">
        <h2 id="about-title" className={H2}>
          {boilerplate.title}
        </h2>
        <p className="max-w-2xl text-ui-lg text-pretty text-text">{boilerplate.text}</p>
        <div>
          <Button size="md" hitArea onClick={() => void copy()}>
            {copied ? pressKit.colours.copied : boilerplate.copy}
          </Button>
          <span role="status" className="sr-only">
            {copied ? pressKit.colours.copied : ""}
          </span>
        </div>
      </Reveal>
      <Reveal index={1} className="mt-pad-lg flex flex-col gap-1 border-t border-line-subtle pt-pad-md">
        <h3 className={LABEL}>{contact.title}</h3>
        <a href={`mailto:${contact.email}`} className="focus-ring inline-flex min-h-11 items-center self-start rounded-control-xs text-ui-lg font-medium text-brand-text underline decoration-brand-line underline-offset-4 sm:min-h-0">
          {contact.email}
        </a>
        <p className="text-ui text-text-muted">{contact.body}</p>
      </Reveal>
    </section>
  );
}

function Downloads() {
  const { assets } = pressKit;
  const sample = useSample();
  return (
    <section aria-labelledby="downloads-title" className="flex flex-col gap-pad-md">
      <Reveal>
        <h2 id="downloads-title" className={H2}>
          {assets.title}
        </h2>
      </Reveal>
      <Reveal index={1}>
        <ul className="flex flex-col border-t border-line-subtle">
          {assets.items.map((a) => (
            <li key={a.name} className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-pad-md border-b border-line-subtle py-pad-sm">
              <div className="flex min-w-0 flex-col">
                <button
                  type="button"
                  onClick={() => sample.show(a.name)}
                  className="focus-ring cursor-pointer self-start rounded-control-xs text-left text-ui-md font-medium text-text after:absolute after:inset-0 hover-fine:text-brand-text"
                >
                  {a.name}
                  <span className="sr-only">
                    , {assets.download}, {a.format}, {a.size}
                  </span>
                </button>
                <span className="text-ui-sm text-text-muted">{a.detail}</span>
              </div>
              <span aria-hidden className="flex items-center gap-pad-sm font-mono text-ui-sm text-text-secondary tabular-nums">
                {sample.shown === a.name ? assets.sample : a.size}
                <span className="rounded-control-xs border border-line px-1.5 py-0.5 text-ui-xs text-text-muted">{a.format}</span>
                <DownloadIcon />
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
      <p role="status" className="sr-only">
        {sample.shown ? assets.sample : ""}
      </p>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4 shrink-0 text-text-muted" aria-hidden>
      <path d="M8 2.75v7.5M4.75 7.25 8 10.5l3.25-3.25M3 13.25h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
