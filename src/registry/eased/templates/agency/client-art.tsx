"use client";

import { motion, type Variants } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import type { Project } from "./content";

/**
 * The clients' sites, drawn: gradient, type and shapes, no photos. The reel plays them in its
 * browser and the work grid uses them as covers, so each one fills whatever box it is given and
 * lays itself out by its own width (container queries) and sizes its type in container units.
 *
 * They are pictures of other brands' work, like a screenshot, so their colours are the clients'
 * own and stay the same in light and dark: they are the one place the template uses literal
 * colours. Inside the reel, each `Line` rises in turn as the page loads (the reel's variants);
 * as a cover, nothing animates.
 *
 * Small text keeps a floor (9–12px) so a phone-width reel stays legible. A thumbnail sets
 * `--art-min: 0` on an ancestor to drop it, so the page shrinks whole, like a screenshot.
 */

export const LINE: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0 },
};

/** One piece of a drawn page that rises with the page's load (variants set by the reel). */
function Line({ className = "", style, children }: { className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <motion.div variants={LINE} className={className} style={style}>
      {children}
    </motion.div>
  );
}

/** A drawn page's top bar: its logo, and its links once the page is wide enough to show them. */
function SiteNav({ logo, links, className = "" }: { logo: ReactNode; links: readonly string[]; className?: string }) {
  return (
    <Line className={`flex items-center justify-between gap-[3cqw] px-[4cqw] py-[3cqw] text-[length:max(calc(var(--art-min,1)*9px),1.6cqw)] ${className}`}>
      {logo}
      <span className="flex gap-[2.5cqw] @max-lg:hidden">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
    </Line>
  );
}

const ROOT = "@container absolute inset-0 flex flex-col overflow-hidden select-none";

/** Kite, a breathing app: a green field that fades to blue, rings breathing out from the word. */
function Kite() {
  return (
    <div
      className={ROOT}
      style={{
        color: "oklch(95% 0.17 125)",
        background:
          "radial-gradient(70% 60% at 30% 35%, oklch(78% 0.17 135), transparent 70%), radial-gradient(80% 70% at 85% 100%, oklch(56% 0.15 255), transparent 75%), oklch(66% 0.15 160)",
      }}
    >
      <SiteNav logo={<span className="text-[length:max(calc(var(--art-min,1)*11px),2.2cqw)] font-semibold">kite</span>} links={["Method", "Science", "Download"]} />
      <div className="relative flex flex-1 flex-col justify-center px-[6cqw]">
        <svg viewBox="0 0 200 200" aria-hidden className="absolute top-1/2 left-[62%] w-[52cqw] -translate-x-1/2 -translate-y-1/2 opacity-40">
          {[36, 56, 76, 96].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="0.75" />
          ))}
        </svg>
        <Line className="relative text-[12cqw] leading-[0.9] font-semibold tracking-[-0.05em]">breathe in</Line>
        <Line className="relative mt-[3cqw] max-w-[44cqw] text-[length:max(calc(var(--art-min,1)*10px),2cqw)] leading-snug opacity-90">
          Four minutes, twice a day. Kite paces your breath with one slow shape.
        </Line>
      </div>
      <Line className="flex items-center gap-[2cqw] px-[6cqw] pb-[5cqw] text-[length:max(calc(var(--art-min,1)*9px),1.6cqw)]">
        <span className="rounded-full px-[2.4cqw] py-[1cqw]" style={{ background: "oklch(95% 0.17 125)", color: "oklch(30% 0.08 160)" }}>
          Get the app
        </span>
        <span>Free for 14 days</span>
      </Line>
    </div>
  );
}

/** Halden Coffee: paper, a low terracotta sun, a serif headline and the three bags. */
function Halden() {
  const ink = "oklch(28% 0.05 45)";
  const bags = ["oklch(62% 0.15 40)", "oklch(45% 0.07 150)", "oklch(30% 0.04 50)"];
  return (
    <div className={ROOT} style={{ color: ink, background: "oklch(95% 0.025 80)" }}>
      <SiteNav logo={<span className="font-serif text-[length:max(calc(var(--art-min,1)*12px),2.6cqw)]">Halden</span>} links={["Shop", "Cafés", "Journal", "Bag (0)"]} />
      <div className="relative flex flex-1 items-center px-[6cqw]">
        <div aria-hidden className="absolute top-[8%] right-[8cqw] size-[30cqw] rounded-full" style={{ background: "oklch(66% 0.15 42)" }} />
        <div className="relative flex flex-col gap-[2.5cqw]">
          <Line className="max-w-[56cqw] font-serif text-[8cqw] leading-[0.95] tracking-[-0.02em]">Roasted slowly, on the coast.</Line>
          <Line className="text-[length:max(calc(var(--art-min,1)*9px),1.7cqw)]">Single origins, roasted every Tuesday in Ericeira.</Line>
        </div>
      </div>
      <Line className="flex gap-[3cqw] px-[6cqw] pb-[5cqw]">
        {bags.map((c, i) => (
          <div key={c} className="flex h-[14cqw] w-[11cqw] flex-col justify-end rounded-t-[1.5cqw] rounded-b-[0.6cqw] p-[1.2cqw]" style={{ background: c }}>
            <div className="h-[2.4cqw] rounded-[0.4cqw]" style={{ background: "oklch(95% 0.025 80)", opacity: 0.9 - i * 0.1 }} />
          </div>
        ))}
      </Line>
    </div>
  );
}

/** Atlas Rail: a night-blue map of routes and stations, the headline and tonight's departures. */
function Atlas() {
  const routes = [
    { d: "M10 150 C 70 120, 110 140, 160 90 S 260 40, 330 60", c: "oklch(74% 0.16 55)" },
    { d: "M20 60 C 90 80, 150 60, 200 110 S 290 170, 340 150", c: "oklch(72% 0.12 195)" },
  ];
  return (
    <div className={ROOT} style={{ color: "oklch(96% 0.01 250)", background: "radial-gradient(90% 80% at 75% 20%, oklch(33% 0.08 265), oklch(20% 0.05 262))" }}>
      <SiteNav logo={<span className="text-[length:max(calc(var(--art-min,1)*11px),2.1cqw)] font-medium">Atlas Rail</span>} links={["Routes", "Sleepers", "Passes", "Sign in"]} />
      <svg viewBox="0 0 350 200" aria-hidden className="absolute right-0 bottom-[18%] w-[68cqw] opacity-90">
        {routes.map((r) => (
          <path key={r.d} d={r.d} fill="none" stroke={r.c} strokeWidth="2.5" strokeLinecap="round" />
        ))}
        {[
          [10, 150],
          [160, 90],
          [330, 60],
          [20, 60],
          [200, 110],
          [340, 150],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="oklch(20% 0.05 262)" stroke="currentColor" strokeWidth="2" />
        ))}
      </svg>
      <div className="relative flex flex-1 flex-col justify-center px-[5cqw]">
        <Line className="max-w-[46cqw] text-[6.4cqw] leading-[1] font-medium tracking-[-0.03em]">Night trains across Europe.</Line>
      </div>
      <Line className="relative mx-[5cqw] mb-[5cqw] grid max-w-[54cqw] gap-[0.8cqw] font-mono text-[length:max(calc(var(--art-min,1)*8px),1.45cqw)] tabular-nums">
        {[
          ["22:40", "Lisbon → Madrid", "On time"],
          ["23:05", "Paris → Berlin", "Platform 4"],
        ].map(([t, r, s]) => (
          <div key={t} className="grid grid-cols-[auto_1fr_auto] gap-[2cqw] border-t border-current/20 pt-[0.8cqw]">
            <span>{t}</span>
            <span>{r}</span>
            <span style={{ color: "oklch(80% 0.13 75)" }}>{s}</span>
          </div>
        ))}
      </Line>
    </div>
  );
}

/** Mono Records: black and yellow, the name as big as the page, a record sliding out of its sleeve. */
function Mono() {
  const yellow = "oklch(90% 0.18 102)";
  return (
    <div className={ROOT} style={{ color: yellow, background: "oklch(16% 0.005 100)" }}>
      <SiteNav logo={<span className="font-mono text-[length:max(calc(var(--art-min,1)*10px),1.8cqw)]">mono.example</span>} links={["Releases", "Artists", "Shop"]} />
      <div className="relative flex-1">
        <div
          aria-hidden
          className="absolute top-[-6%] right-[-16cqw] size-[42cqw] rounded-full"
          style={{
            background: `radial-gradient(circle, ${yellow} 0 16%, oklch(16% 0.005 100) 16.5% 18%, transparent 18.5%), repeating-radial-gradient(circle, oklch(24% 0.005 100) 0 0.5cqw, oklch(19% 0.005 100) 0.5cqw 1cqw)`,
          }}
        />
        <Line className="absolute top-[6%] left-[4cqw] max-w-[40cqw] font-mono text-[length:max(calc(var(--art-min,1)*9px),1.6cqw)] leading-snug">
          New: Lumen, Tidal Hours (LP). Out on vinyl 14 November.
        </Line>
      </div>
      <Line className="relative px-[3cqw] pb-[2cqw] text-[36cqw] leading-[0.78] font-bold tracking-[-0.07em]">mono</Line>
    </div>
  );
}

/** Fenna: blush paper, three soft bottles standing in a row and a quiet italic line. */
function Fenna() {
  const ink = "oklch(32% 0.04 20)";
  const bottles = [
    { h: "34cqw", c: "oklch(84% 0.06 25)" },
    { h: "26cqw", c: "oklch(90% 0.04 60)" },
    { h: "30cqw", c: "oklch(76% 0.07 15)" },
  ];
  return (
    <div className={ROOT} style={{ color: ink, background: "radial-gradient(80% 70% at 70% 80%, oklch(90% 0.05 25), oklch(95% 0.02 40))" }}>
      <SiteNav logo={<span className="font-serif text-[length:max(calc(var(--art-min,1)*12px),2.6cqw)]">Fenna</span>} links={["Routine", "Ingredients", "Shop"]} />
      <div className="flex flex-1 items-end justify-between gap-[4cqw] px-[6cqw] pb-[6cqw]">
        <div className="flex flex-col gap-[2cqw] self-center">
          <Line className="font-serif text-[7cqw] leading-[1] italic">Less, but daily.</Line>
          <Line className="max-w-[34cqw] text-[length:max(calc(var(--art-min,1)*9px),1.6cqw)]">Three products. One routine. Two minutes.</Line>
        </div>
        <Line className="flex items-end gap-[2cqw]">
          {bottles.map((b) => (
            <div key={b.c} className="flex w-[9cqw] flex-col items-center" style={{ height: b.h }}>
              <div className="h-[3cqw] w-[4cqw] rounded-t-[0.6cqw]" style={{ background: ink }} />
              <div className="w-full flex-1 rounded-[3cqw]" style={{ background: b.c }} />
            </div>
          ))}
        </Line>
      </div>
    </div>
  );
}

/** Ostra: deep green, a mint card on its edge and the promise in two lines. */
function Ostra() {
  const mint = "oklch(90% 0.08 165)";
  return (
    <div className={ROOT} style={{ color: mint, background: "radial-gradient(90% 90% at 20% 10%, oklch(42% 0.09 165), oklch(26% 0.05 170))" }}>
      <SiteNav logo={<span className="text-[length:max(calc(var(--art-min,1)*11px),2.2cqw)] font-semibold tracking-[-0.03em]">ostra</span>} links={["Accounts", "Invoices", "Taxes", "Log in"]} />
      <div className="relative flex flex-1 items-center px-[6cqw]">
        <Line className="max-w-[50cqw] text-[6.2cqw] leading-[1.02] font-medium tracking-[-0.03em]">Banking for people who make things.</Line>
        <div
          aria-hidden
          className="absolute top-1/2 right-[6cqw] flex aspect-[1.586] w-[36cqw] -translate-y-1/2 rotate-[-8deg] flex-col justify-between rounded-[2.4cqw] p-[2.6cqw]"
          style={{ background: `linear-gradient(135deg, ${mint}, oklch(78% 0.1 175))`, color: "oklch(26% 0.05 170)" }}
        >
          <span className="text-[length:max(calc(var(--art-min,1)*9px),1.8cqw)] font-semibold">ostra</span>
          <span className="h-[4cqw] w-[6cqw] rounded-[0.8cqw]" style={{ background: "oklch(26% 0.05 170 / 0.25)" }} />
          <span className="font-mono text-[length:max(calc(var(--art-min,1)*8px),1.5cqw)] tabular-nums">•••• 4821</span>
        </div>
      </div>
    </div>
  );
}

const ART: Record<Project["id"], () => ReactNode> = { kite: Kite, halden: Halden, atlas: Atlas, mono: Mono, fenna: Fenna, ostra: Ostra };

/** A client's drawn site, filling its positioned parent. */
export function ClientArt({ id }: { id: Project["id"] }) {
  const Art = ART[id];
  return <Art />;
}

/* ---------- Covers: the work as a case study shows it ------------------------------------- */

/** A phone at `width` of its parent, its screen a container of its own; it bleeds off whatever edge it crosses. */
function Phone({ className = "", screen, children }: { className?: string; screen: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`absolute aspect-[9/19.5] rounded-[16%/7.4%] p-[3.2%] ${className}`}
      style={{ background: "oklch(18% 0.01 160)", boxShadow: "0 2cqw 5cqw -1cqw oklch(15% 0.03 160 / 0.45)" }}
    >
      <div className="@container flex size-full flex-col overflow-hidden rounded-[13%/6%]" style={screen}>
        {children}
      </div>
    </div>
  );
}

/** A phone screen's status bar: the time and nothing else. */
function Status() {
  return <span className="px-[9cqw] pt-[6cqw] text-[5.5cqw] font-semibold tabular-nums">9:41</span>;
}

/** Kite, as its case study opens: the mark on Kite's green and two screens of the app, a session and the week. */
function KiteCover() {
  const lime = "oklch(93% 0.17 125)";
  const deep = "oklch(27% 0.05 165)";
  const week = [4, 8, 4, 0, 4, 4, 4];
  const most = Math.max(...week);
  return (
    <div className={ROOT} style={{ color: lime, background: "oklch(50% 0.1 160)" }}>
      <div className="relative flex flex-col gap-[1.6cqw] px-[5cqw] pt-[5cqw]">
        <span className="text-[7cqw] leading-[0.9] font-semibold tracking-[-0.05em]">kite</span>
        <span className="max-w-[30cqw] text-[length:max(calc(var(--art-min,1)*9px),1.7cqw)] leading-snug opacity-90">Four minutes, twice a day. A breathing app that paces you with one slow shape.</span>
      </div>
      <Phone className="top-[12cqw] left-[44cqw] w-[22cqw]" screen={{ background: deep, color: lime }}>
        <Status />
        <span className="mt-[10cqw] px-[9cqw] text-[6cqw] opacity-80">Morning</span>
        <div className="relative mx-auto mt-[12cqw] grid aspect-square w-[78cqw] place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none">
            {[48, 41, 34].map((r, i) => (
              <circle key={r} cx="50" cy="50" r={r} stroke="currentColor" strokeOpacity={0.25 + i * 0.3} strokeWidth={i === 2 ? 1.5 : 0.75} />
            ))}
          </svg>
          <span className="relative text-[8cqw] font-semibold tracking-[-0.04em]">Breathe in</span>
        </div>
        <span className="mt-[10cqw] text-center text-[12cqw] font-semibold tracking-[-0.04em] tabular-nums">3:12</span>
        <span className="text-center text-[5cqw] opacity-70">left in this session</span>
      </Phone>
      <Phone className="top-[20cqw] left-[70cqw] w-[22cqw]" screen={{ background: "oklch(96% 0.03 115)", color: deep }}>
        <Status />
        <span className="mt-[10cqw] px-[9cqw] text-[6cqw] opacity-70">This week</span>
        <span className="px-[9cqw] text-[17cqw] leading-none font-semibold tracking-[-0.05em] tabular-nums">
          {week.reduce((a, b) => a + b, 0)} min
        </span>
        <div className="mx-[9cqw] mt-[12cqw] flex h-[44cqw] items-end gap-[3cqw] border-b" style={{ borderColor: "oklch(27% 0.05 165 / 0.2)" }}>
          {week.map((m, i) => (
            <span key={i} className="flex-1 rounded-t-[1.5cqw]" style={{ height: `${Math.max((m / most) * 100, 3)}%`, background: m ? "oklch(50% 0.1 160)" : "oklch(27% 0.05 165 / 0.15)" }} />
          ))}
        </div>
        <div className="mx-[9cqw] mt-[2cqw] flex justify-between text-[4.5cqw] opacity-60">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="flex-1 text-center">
              {d}
            </span>
          ))}
        </div>
        <span className="mt-[10cqw] px-[9cqw] text-[5cqw] opacity-70">7 sessions, no reminders</span>
      </Phone>
    </div>
  );
}

/** `n` of Fenna's product unit, `--u` on its cover. */
const u = (n: number) => `calc(var(--u) * ${n})`;

/** Fenna's three products on a ledge, each in its own colour with the same label. */
function FennaCover() {
  const ink = "oklch(32% 0.04 20)";
  const products = [
    { n: "01", name: "Cleanse", size: "150 ml", body: "oklch(78% 0.07 25)", cap: ink, w: 12, h: 34, pump: true },
    { n: "02", name: "Treat", size: "30 ml", body: "oklch(93% 0.03 70)", cap: "oklch(70% 0.05 40)", w: 9, h: 25, pump: false },
    { n: "03", name: "Keep", size: "50 ml", body: "oklch(56% 0.08 20)", cap: "oklch(93% 0.03 70)", w: 16, h: 14, pump: false, text: "oklch(95% 0.02 60)" },
  ];
  return (
    <div className={ROOT} style={{ color: ink, background: "oklch(92% 0.035 35)", containerType: "size", ["--u" as string]: "min(1cqw, 1.8cqh)" }}>
      <div className="relative flex flex-col gap-[1.2cqw] px-[5cqw] pt-[5cqw]">
        <span className="font-serif text-[5.5cqw] leading-none">Fenna</span>
        <span className="font-serif text-[length:max(calc(var(--art-min,1)*10px),2.2cqw)] italic">Less, but daily.</span>
      </div>
      {/* The ledge they stand on. */}
      <div className="absolute inset-x-0 bottom-0 h-[24%]" style={{ background: "oklch(85% 0.05 30)" }} />
      {/* The products are sized in `u`, a hundredth of the width or 1.8% of the height, whichever is less, so the tall bottle fits a banner. */}
      <div className="absolute bottom-[18%] left-1/2 flex -translate-x-[40%] items-end" style={{ gap: u(4) }}>
        {products.map((p) => (
          <div key={p.n} className="relative flex flex-col items-center" style={{ width: u(p.w) }}>
            {p.pump ? (
              <>
                <span style={{ height: u(1.2), width: u(5), translate: `${u(1.6)} 0`, borderRadius: u(0.4), background: p.cap }} />
                <span style={{ height: u(3), width: u(1.4), background: p.cap }} />
                <span style={{ height: u(2), width: u(5), borderRadius: `${u(0.8)} ${u(0.8)} 0 0`, background: p.cap }} />
              </>
            ) : (
              <span className="w-[70%]" style={{ height: u(p.h < 20 ? 3.4 : 5), borderRadius: `${u(0.8)} ${u(0.8)} 0 0`, background: p.cap }} />
            )}
            <div
              className="flex w-full flex-col items-center justify-center text-center"
              style={{
                height: u(p.h),
                gap: u(0.6),
                background: p.body,
                color: "text" in p ? p.text : undefined,
                borderRadius: p.h < 20 ? u(1.4) : `0 0 ${u(1.4)} ${u(1.4)}`,
                boxShadow: `0 ${u(1.4)} ${u(2)} ${u(-1)} oklch(30% 0.05 20 / 0.35)`,
              }}
            >
              <span className="font-serif leading-none" style={{ fontSize: u(2.4) }}>
                fenna
              </span>
              <span className="tabular-nums" style={{ fontSize: u(1.2) }}>
                {p.n} {p.name}
              </span>
              <span className="tabular-nums opacity-70" style={{ fontSize: u(1) }}>
                {p.size}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Ostra's app on its mint, the card behind it: the balance, the tax set aside and the invoices. */
function OstraCover() {
  const mint = "oklch(90% 0.08 165)";
  const deep = "oklch(26% 0.05 170)";
  // A quarter of the balance is set aside for tax; the sum is worked out, not typed.
  const balance = 12480.2;
  const eur = (n: number) => `€${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const invoices = [
    { n: "042", state: "Due in 6 days", amount: 1850 },
    { n: "041", state: "Paid", amount: 2400 },
    { n: "040", state: "Paid", amount: 980 },
  ];
  return (
    <div className={ROOT} style={{ color: deep, background: mint }}>
      <div className="relative flex flex-col gap-[1.2cqw] px-[5cqw] pt-[5cqw]">
        <span className="text-[5.5cqw] leading-none font-semibold tracking-[-0.04em]">ostra</span>
        <span className="max-w-[28cqw] text-[length:max(calc(var(--art-min,1)*9px),1.8cqw)] leading-snug">Banking for people who make things.</span>
      </div>
      <div
        className="absolute top-[22cqw] left-[12cqw] flex aspect-[1.586] w-[34cqw] rotate-[-10deg] flex-col justify-between rounded-[2.4cqw] p-[2.4cqw]"
        style={{ background: `linear-gradient(135deg, ${deep}, oklch(36% 0.07 168))`, color: mint }}
      >
        <span className="text-[2.2cqw] font-semibold tracking-[-0.03em]">ostra</span>
        <span className="font-mono text-[1.6cqw] tabular-nums">•••• 4821</span>
      </div>
      <Phone className="top-[10cqw] left-[56cqw] w-[26cqw]" screen={{ background: "oklch(98% 0.01 165)", color: deep }}>
        <Status />
        <span className="mt-[10cqw] px-[9cqw] text-[5.5cqw] opacity-70">Balance</span>
        <span className="px-[9cqw] text-[12cqw] leading-tight font-semibold tracking-[-0.04em] tabular-nums">{eur(balance)}</span>
        <div className="mx-[7cqw] mt-[6cqw] flex flex-col gap-[1.5cqw] rounded-[5cqw] p-[5cqw]" style={{ background: mint }}>
          <span className="text-[5cqw]">Set aside for tax, 25%</span>
          <span className="text-[8cqw] font-semibold tabular-nums">{eur(balance / 4)}</span>
        </div>
        <span className="mt-[8cqw] px-[9cqw] text-[5.5cqw] font-semibold">Invoices</span>
        <div className="mt-[2cqw] flex flex-col px-[9cqw] text-[5cqw]">
          {invoices.map((inv) => (
            <div key={inv.n} className="flex items-baseline justify-between border-t py-[3cqw]" style={{ borderColor: "oklch(26% 0.05 170 / 0.12)" }}>
              <span className="flex flex-col">
                <span className="tabular-nums">Invoice {inv.n}</span>
                <span className="text-[4.2cqw] opacity-60">{inv.state}</span>
              </span>
              <span className="font-semibold tabular-nums">{eur(inv.amount)}</span>
            </div>
          ))}
        </div>
      </Phone>
    </div>
  );
}

/**
 * The work grid's covers: the case study's opening picture. Kite, Fenna and Ostra show the work
 * (the app's screens, the products, the banking app) where the site alone would not; the
 * others are their sites as the reel plays them.
 */
const COVER: Partial<Record<Project["id"], () => ReactNode>> = { kite: KiteCover, fenna: FennaCover, ostra: OstraCover };

/** A client's cover, filling its positioned parent. */
export function ClientCover({ id }: { id: Project["id"] }) {
  const Art = COVER[id] ?? ART[id];
  return <Art />;
}
