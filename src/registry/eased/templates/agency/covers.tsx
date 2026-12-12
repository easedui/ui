"use client";

import type { ReactNode } from "react";
import { Tiles } from "./kit";

/**
 * The notes' covers, for the latest strip and the journal: each a piece of the story it heads,
 * drawn in code like the client sites (the awards poster, a slide from the motion talk, the job
 * card, a spread from Kite's year-one report, four Mono sleeves). Like the client sites they are
 * pictures of printed and projected things, so their colours are literal and hold in both themes.
 *
 * Each fills its positioned parent, whatever its shape (a square thumbnail, a 3:2 card, a 3:1
 * banner), and centres its piece at the largest size that fits; the piece sizes its type in
 * container units so it shrinks whole, like a photograph. Hidden from assistive tech: the note's
 * title says what it is.
 */

export type NoteArt = "award" | "motion" | "roles" | "rings" | "sleeves";

/** The paper's shadow on the backdrop: printed pieces sit on a table, not on the screen. */
const SHADOW = "0 0.6cqw 1.2cqw oklch(20% 0.02 60 / 0.18), 0 3cqw 6cqw -1cqw oklch(20% 0.02 60 / 0.22)";

/**
 * A backdrop that fills its parent and the piece on it: `ratio` wide by 1 high, at `fill` of
 * the backdrop's width or height, whichever runs out first. The piece is the container its
 * type is sized against.
 */
function Stage({
  background,
  ratio,
  fill = 0.86,
  paper,
  className = "",
  children,
}: {
  background: string;
  ratio: number;
  fill?: number;
  /** The piece's own colours; `shadow` for a printed piece lying on the backdrop. */
  paper?: { background?: string; color: string; shadow?: boolean };
  className?: string;
  children: ReactNode;
}) {
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center overflow-hidden select-none [container-type:size]" style={{ background }}>
      <div
        className={`@container relative ${className}`}
        style={{
          aspectRatio: ratio,
          width: `min(${fill * 100}cqw, ${fill * 100 * ratio}cqh)`,
          background: paper?.background,
          color: paper?.color,
          boxShadow: paper?.shadow ? SHADOW : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** The Lisbon Design Awards' winners poster: the year, the category and Tessera's name on it. */
function Award() {
  const ink = "oklch(22% 0.02 260)";
  const red = "oklch(58% 0.19 30)";
  const rule = { borderColor: `color-mix(in oklab, ${ink} 30%, transparent)` };
  return (
    <Stage background="oklch(84% 0.02 70)" ratio={0.707} paper={{ background: "oklch(96% 0.012 85)", color: ink, shadow: true }} className="flex rotate-[-2deg] flex-col p-[7cqw]">
      <div className="flex items-baseline justify-between text-[5cqw] font-semibold tracking-[-0.02em]">
        <span>Lisbon Design Awards</span>
        <span className="tabular-nums" style={{ color: red }}>
          2026
        </span>
      </div>
      <div className="mt-[3cqw] h-[0.6cqw]" style={{ background: ink }} />
      <p className="mt-[9cqw] font-serif text-[17cqw] leading-[0.88] tracking-[-0.03em]">Studio of the year</p>
      <div className="mt-auto grid gap-[2cqw] font-mono text-[3.6cqw] leading-tight">
        {[
          ["Studio of the year", "Tessera Studio"],
          ["Digital product", "Atlas Rail, booking"],
          ["Teatro da Ribeirinha", "1 October"],
        ].map(([left, right]) => (
          <div key={left} className="grid grid-cols-2 gap-[3cqw] border-t pt-[1.6cqw]" style={rule}>
            <span>{left}</span>
            <span>{right}</span>
          </div>
        ))}
      </div>
      <div
        className="absolute top-[30%] right-[5cqw] flex size-[22cqw] rotate-[-12deg] items-center justify-center rounded-full text-[3.6cqw] font-semibold"
        style={{ background: red, color: "oklch(97% 0.01 85)" }}
      >
        Winner
      </div>
    </Stage>
  );
}

/** A slide from the motion talk: Kite's breath written down as a curve with its timing. */
function Motion() {
  const tile = "var(--tessera-tile)";
  const muted = { color: "oklch(45% 0.01 262)" };
  // Kite's breath: four seconds in, six out, eased at both ends, no bounce. x is seconds × 30.
  const breath = "M0 110 C 60 110, 60 10, 120 10 C 210 10, 210 110, 300 110";
  return (
    <Stage
      background="oklch(24% 0.012 262)"
      ratio={16 / 9}
      fill={0.86}
      paper={{ background: "oklch(97% 0.004 90)", color: "oklch(20% 0.015 262)" }}
      className="flex flex-col p-[4.5cqw]"
    >
      <div className="flex items-baseline justify-between text-[1.9cqw]" style={muted}>
        <span>Motion before screens</span>
        <span className="tabular-nums">07 / 32</span>
      </div>
      <div className="grid flex-1 grid-cols-[5fr_7fr] items-center gap-[4cqw]">
        <div className="flex flex-col gap-[2cqw]">
          <p className="text-[5.2cqw] leading-[1] font-semibold tracking-[-0.03em]">One breath, written down.</p>
          <p className="font-mono text-[1.9cqw] leading-snug" style={muted}>
            4s in, 6s out, eased both ends, no bounce
          </p>
        </div>
        <svg viewBox="-8 -4 316 136" className="w-full overflow-visible" fill="none">
          {[0, 60, 120, 180, 240, 300].map((x) => (
            <g key={x}>
              <line x1={x} x2={x} y1="0" y2="114" stroke="currentColor" strokeOpacity=".12" strokeWidth=".75" />
              <text x={x} y="128" textAnchor="middle" fill="currentColor" fillOpacity=".55" fontSize="8" className="font-mono">
                {x / 30}s
              </text>
            </g>
          ))}
          <line x1="0" x2="300" y1="110" y2="110" stroke="currentColor" strokeOpacity=".4" strokeWidth=".75" />
          <path d={breath} stroke={tile} strokeWidth="3" strokeLinecap="round" />
          {[
            [0, 110],
            [120, 10],
            [300, 110],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4.5" fill="oklch(97% 0.004 90)" stroke={tile} strokeWidth="2" />
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-[1.2cqw] text-[1.9cqw]" style={muted}>
        <Tiles className="size-[2.2cqw]" />
        Leah Whitfield, Tessera
      </div>
    </Stage>
  );
}

/** The studio's job card for the role, in its ink and tile: the post as it went out. */
function Roles() {
  const paper = "oklch(96% 0.01 85)";
  return (
    <Stage background="oklch(90% 0.012 262)" ratio={0.8} paper={{ background: "var(--tessera-ink)", color: paper, shadow: true }} className="flex rotate-[2deg] flex-col p-[7cqw]">
      <div className="flex items-center justify-between text-[4.4cqw] font-semibold tracking-[-0.03em]">
        <span className="flex items-center gap-[2cqw]">
          <Tiles className="size-[4.6cqw]" />
          Tessera
        </span>
        <span className="rounded-full px-[2.6cqw] py-[0.8cqw] text-[3.4cqw] font-medium tracking-normal" style={{ background: "var(--tessera-tile)" }}>
          Hiring
        </span>
      </div>
      <p className="mt-auto text-[12.5cqw] leading-[0.92] font-semibold tracking-[-0.045em]">Senior product designer</p>
      <div className="mt-[7cqw] grid gap-[1.6cqw] text-[3.6cqw] leading-tight">
        {["Lisbon or remote in Europe", "€58,000 to €72,000", "jobs@tessera.example"].map((line) => (
          <span key={line} className="border-t pt-[1.6cqw]" style={{ borderColor: `color-mix(in oklab, ${paper} 25%, transparent)` }}>
            {line}
          </span>
        ))}
      </div>
    </Stage>
  );
}

/** A spread from Kite's year-one report: the retention number on Kite's green, the sessions on the right. */
function Rings() {
  const green = "oklch(42% 0.09 160)";
  const lime = "oklch(93% 0.17 125)";
  const ink = "oklch(26% 0.05 160)";
  return (
    <Stage background="oklch(86% 0.03 140)" ratio={1.5} fill={0.84} paper={{ color: ink, shadow: true }} className="grid grid-cols-2">
      <div className="flex flex-col p-[4cqw]" style={{ background: green, color: lime }}>
        <span className="text-[2cqw] font-semibold">kite</span>
        <p className="mt-auto text-[17cqw] leading-[0.85] font-semibold tracking-[-0.06em] tabular-nums">61%</p>
        <p className="mt-[2cqw] max-w-[36cqw] text-[1.9cqw] leading-snug">of people who breathe on day one still breathe daily a month later.</p>
      </div>
      <div className="flex flex-col gap-[2.4cqw] p-[4cqw]" style={{ background: "oklch(97% 0.012 110)" }}>
        <span className="text-[2cqw]">Year one, 2025 to 2026</span>
        <p className="text-[3.6cqw] leading-[1.05] font-semibold tracking-[-0.03em]">The average session</p>
        <div className="grid gap-[1.6cqw] text-[1.7cqw] tabular-nums">
          {[
            { label: "Prototype", time: "0:40", share: 1 / 6 },
            { label: "Today", time: "4:00", share: 1 },
          ].map((bar) => (
            <div key={bar.label} className="grid gap-[0.6cqw]">
              <span className="flex justify-between">
                <span>{bar.label}</span>
                <span>{bar.time}</span>
              </span>
              <span
                className="h-[2.4cqw] rounded-[0.4cqw]"
                style={{ width: `${bar.share * 100}%`, background: bar.share === 1 ? green : `color-mix(in oklab, ${green} 35%, transparent)` }}
              />
            </div>
          ))}
        </div>
        <p className="mt-auto border-t pt-[1.4cqw] text-[1.7cqw] leading-snug" style={{ borderColor: `color-mix(in oklab, ${ink} 25%, transparent)` }}>
          Fewer than 2% turned on the reminder.
        </p>
      </div>
      {/* The fold. */}
      <div className="absolute inset-y-0 left-1/2 w-[6cqw] -translate-x-1/2" style={{ background: "linear-gradient(90deg, transparent, oklch(20% 0.02 160 / 0.18) 50%, transparent)" }} />
    </Stage>
  );
}

/**
 * Four Mono sleeves from the system, releases 009 to 012: the artist's top half, each its own,
 * over the label's black half with the name in yellow, cropped differently every time.
 */
function Sleeves() {
  const yellow = "oklch(90% 0.18 102)";
  const black = "oklch(16% 0.005 100)";
  const sleeves = [
    { n: "009", top: "linear-gradient(180deg, oklch(62% 0.09 240), oklch(80% 0.07 60))", crop: "translate-x-[-4%] translate-y-[18%]" },
    {
      n: "010",
      top: "linear-gradient(90deg, oklch(58% 0.16 30) 0 38%, oklch(86% 0.05 90) 38% 62%, oklch(40% 0.06 150) 62%)",
      crop: "translate-x-[-30%] translate-y-[8%]",
    },
    { n: "011", top: "oklch(93% 0.01 90)", crop: "translate-x-[8%] translate-y-[30%]" },
    { n: "012", top: `radial-gradient(circle at 50% 120%, ${yellow} 0 28%, oklch(34% 0.03 250) 29%)`, crop: "translate-x-[-14%] translate-y-[2%]" },
  ];
  return (
    <Stage background="oklch(82% 0.006 100)" ratio={1} fill={0.82} className="grid grid-cols-2 gap-[3cqw]">
      {sleeves.map((s) => (
        <div key={s.n} className="relative flex flex-col overflow-hidden rounded-[0.6cqw]" style={{ boxShadow: SHADOW }}>
          <div className="flex-1" style={{ background: s.top }} />
          <div className="relative flex-1 overflow-hidden" style={{ background: black, color: yellow }}>
            <span className={`absolute top-0 left-0 text-[22cqw] leading-[0.8] font-bold tracking-[-0.07em] whitespace-nowrap ${s.crop}`}>mono</span>
            <span className="absolute right-0 bottom-0 px-[1.4cqw] py-[1cqw] font-mono text-[2cqw] tabular-nums" style={{ background: black }}>
              MONO {s.n}
            </span>
          </div>
        </div>
      ))}
    </Stage>
  );
}

const ART: Record<NoteArt, () => ReactNode> = { award: Award, motion: Motion, roles: Roles, rings: Rings, sleeves: Sleeves };

/** A note's drawn cover, filling its positioned parent. */
export function NoteCover({ art }: { art: NoteArt }) {
  const Art = ART[art];
  return <Art />;
}
