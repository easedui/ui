"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { snappy, useSafeReducedMotion } from "../lib/motion";
import { ChartDataTable } from "../_primitives/chart-core/data-table";
import { useDrawIn } from "../_primitives/chart-core/draw-in";
import { ChartGrid, ChartXAxis, gutterFor } from "../_primitives/chart-core/grid";
import { ChartLegend, ChartSwatch } from "../_primitives/chart-core/legend";
import { baselineOf, sampleAt, samplesToArea, samplesToPath, useMorphPath, type Curve, type MorphFrame } from "../_primitives/chart-core/morph";
import { useChartTransition } from "../_primitives/chart-core/range";
import { linear, niceScale, thinLabels, type Domain } from "../_primitives/chart-core/scales";
import { ChartTooltip, Crosshair, useActiveStore, useChartScrub } from "../_primitives/chart-core/scrub";
import { ChartTokens, chartColor } from "../_primitives/chart-core/tokens";
import { useChartSize } from "../_primitives/chart-core/use-chart-size";

export type AreaDatum = Record<string, string | number>;

export type AreaSeries<D extends AreaDatum = AreaDatum> = {
  /** The datum field holding this series' values. */
  key: keyof D & string;
  /** Names the series in the tooltip, the legend and the hidden table. */
  label: string;
};

export type AreaChartProps<D extends AreaDatum> = {
  /** Points, oldest first, evenly spaced (days, weeks…). */
  data: readonly D[];
  /** The field naming each point, e.g. an ISO date. Labels with the same key slide when the data changes. */
  xKey: keyof D & string;
  /** The filled series. */
  series: AreaSeries<D>;
  /** A second series to read against, such as the previous period: a dashed line at 40%, no fill. */
  compare?: AreaSeries<D>;
  /** The figure's name, e.g. "Signups per week, last 13 weeks". */
  label: string;
  /** Default `var(--eased-chart-1)`. The comparison line uses the same colour. */
  color?: string;
  /** Default "monotone". */
  curve?: Curve;
  /** Total height in px, legend excluded, x labels included. Default 240. */
  height?: number;
  /** Formats values (tooltip, screen readers). */
  format?: (value: number) => string;
  /** Compact gridline labels. Defaults to a compact `format`. */
  formatTick?: (value: number) => string;
  /** Formats a key for the x axis. */
  formatX?: (key: string) => string;
  /** Formats a key for the tooltip and screen readers. Defaults to `formatX`. */
  formatXDetail?: (key: string) => string;
  /** The scrubbed point, or `null` when scrubbing stops: drive a headline outside the chart. */
  onActiveChange?: (index: number | null, datum: D | null) => void;
  className?: string;
};

const TOP = 10;
const AXIS = 24;
const compact = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 });
const defaultFormat = (v: number) => new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(v);
const identity = (k: string) => k;

/**
 * One filled series, with an optional dashed line to compare it against. The area draws in
 * left to right once; new data morphs from the shape on screen, resampled on shared x
 * positions, while the value scale springs and gridlines slide. Scrubbing glides a crosshair
 * and dot on the snappy spring and the tooltip trails a beat behind. Paths are written
 * straight to the DOM, so nothing re-renders per frame.
 */
export function AreaChart<D extends AreaDatum>({
  data,
  xKey,
  series,
  compare,
  label,
  color = chartColor(1),
  curve = "monotone",
  height = 240,
  format = defaultFormat,
  formatTick,
  formatX = identity,
  formatXDetail,
  onActiveChange,
  className = "",
}: AreaChartProps<D>) {
  const reduced = useSafeReducedMotion();
  const transition = useChartTransition();
  const detail = formatXDetail ?? formatX;
  const [box, { width }] = useChartSize();
  const id = useId().replace(/:/g, "");
  const n = data.length;
  const keys = useMemo(() => data.map((d) => String(d[xKey])), [data, xKey]);
  const plotH = Math.max(0, height - AXIS);
  const valueOf = (d: D | undefined, key: string) => Number(d?.[key]) || 0;

  const seriesKey = series.key;
  const compareKey = compare?.key;
  const values = useMemo(() => data.map((d) => Number(d[seriesKey]) || 0), [data, seriesKey]);
  const previous = useMemo(() => (compareKey ? data.map((d) => Number(d[compareKey]) || 0) : null), [data, compareKey]);
  const scale = useMemo(() => niceScale(previous ? [...values, ...previous] : values, { zero: true, ticks: 4 }), [values, previous]);
  // An empty chart has no series: what was there flattens into the baseline and goes.
  const shape = useMemo(() => {
    const s: Record<string, readonly number[]> = {};
    if (n > 0) s.value = values;
    if (n > 0 && previous) s.compare = previous;
    return { domain: scale.domain, series: s };
  }, [n, values, previous, scale.domain]);

  const tickFormat = formatTick ?? ((v: number) => (Math.abs(v) >= 1000 ? compact.format(v) : format(v)));
  const gutter = gutterFor(scale.ticks.map(tickFormat));
  const plotW = Math.max(0, width - gutter);
  const xOf = useCallback((i: number) => (n > 1 ? (i / (n - 1)) * plotW : plotW), [n, plotW]);
  const indexAt = useCallback((px: number) => (n > 1 ? Math.round((px / Math.max(1, plotW)) * (n - 1)) : 0), [n, plotW]);

  // The live domain feeds the gridlines; the morph feeds paths, domain and the active dot.
  const store = useActiveStore();
  const domain = useMotionValue<Domain>(scale.domain);
  const dotY = useMotionValue(0);
  const area = useRef<SVGPathElement>(null);
  const line = useRef<SVGPathElement>(null);
  const dashed = useRef<SVGPathElement>(null);
  const frameRef = useRef<MorphFrame | null>(null);
  const draw = useCallback(
    (f: MorphFrame) => {
      frameRef.current = f;
      domain.set(f.domain);
      const x = (u: number) => u * plotW;
      const y = linear(f.domain, [plotH, TOP]);
      const { value, compare: prev } = f.series;
      line.current?.setAttribute("d", value ? samplesToPath(value, x, y) : "");
      area.current?.setAttribute("d", value ? samplesToArea(value, x, y, y(baselineOf(f.domain))) : "");
      dashed.current?.setAttribute("d", prev ? samplesToPath(prev, x, y) : "");
      // A dot held by the keyboard rides the morph with the line under it.
      const i = store.get();
      if (i !== null && value) dotY.jump(y(sampleAt(value, n > 1 ? i / (n - 1) : 1)));
    },
    [domain, dotY, store, plotW, plotH, n],
  );
  const morph = useMorphPath(shape, {
    onFrame: draw,
    curve,
    transition,
    animate: !reduced,
    samples: Math.min(400, Math.max(160, n * 10)),
  });
  useLayoutEffect(() => morph.redraw(), [draw, morph]);

  // Draw-in: a left-to-right clip, once.
  const progress = useDrawIn(box, { reduced });
  const plotWMV = useMotionValue(plotW);
  useLayoutEffect(() => plotWMV.set(plotW), [plotW, plotWMV]);
  const clipWidth = useTransform([progress, plotWMV], ([p, w]: number[]) => p * (w + 8));

  const valueText = (i: number) => {
    const d = data[i];
    if (!d) return "";
    const main = `${series.label} ${format(valueOf(d, series.key))}`;
    return `${detail(keys[i])}: ${compare ? `${main}, ${compare.label} ${format(valueOf(d, compare.key))}` : main}`;
  };
  const scrub = useChartScrub({
    count: n,
    store,
    xOf,
    indexAt,
    valueText,
    label,
    reduced,
    onActiveChange: (i) => {
      const f = frameRef.current;
      if (i !== null && f?.series.value) {
        const target = linear(f.domain, [plotH, TOP])(sampleAt(f.series.value, n > 1 ? i / (n - 1) : 1));
        if (reduced || scrub.opacity.get() < 0.01) dotY.jump(target);
        else animate(dotY, target, snappy);
      }
      onActiveChange?.(i, i === null ? null : (data[i] ?? null));
    },
  });
  // Once a comparison has been shown, its legend row stays: removing it flattens the dashed line
  // on the morph without the plot jumping up mid-flight.
  const [legendRow, setLegendRow] = useState(compare !== undefined);
  if (compare && !legendRow) setLegendRow(true);
  const tooltipX = useCallback((i: number) => gutter + xOf(i), [gutter, xOf]);

  const labelItems = thinLabels(n, plotW, 76).map((i) => ({
    key: keys[i],
    text: formatX(keys[i]),
    x: xOf(i),
    align: i === n - 1 ? ("end" as const) : i === 0 ? ("start" as const) : ("center" as const),
  }));

  return (
    <figure className={`flex min-w-0 flex-col gap-3 ${className}`} aria-label={label}>
      <ChartTokens />
      {legendRow && (
        <ChartLegend
          shape="line"
          items={[{ key: series.key, label: series.label, color }, ...(compare ? [{ key: compare.key, label: compare.label, color, dashed: true }] : [])]}
        />
      )}
      <div ref={box} className="relative w-full min-w-0" style={{ height }}>
        {width > 0 && (
          <>
            <svg aria-hidden width={width} height={plotH} className="absolute inset-x-0 top-0 overflow-visible">
              <defs>
                <clipPath id={`${id}-clip`}>
                  <motion.rect x={-4} y={-8} height={plotH + 16} width={clipWidth} />
                </clipPath>
                <linearGradient id={`${id}-wash`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={color} stopOpacity={0.24} />
                  <stop offset="1" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <ChartGrid ticks={scale.ticks} domain={domain} width={width} gutter={gutter} range={[TOP, plotH]} format={tickFormat} reduced={reduced} />
              <g transform={`translate(${gutter} 0)`}>
                <g clipPath={`url(#${id}-clip)`}>
                  <path ref={area} fill={`url(#${id}-wash)`} />
                  <path ref={dashed} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4" strokeOpacity={0.4} />
                  <path ref={line} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <Crosshair x={scrub.x} opacity={scrub.opacity} top={TOP - 4} height={plotH} />
                <motion.circle
                  r={4}
                  cx={0}
                  cy={0}
                  fill={color}
                  stroke="var(--chart-surface, var(--eased-surface))"
                  strokeWidth={2}
                  paintOrder="stroke"
                  style={{ x: scrub.x, y: dotY, opacity: scrub.opacity }}
                />
              </g>
            </svg>
            <ChartXAxis className="absolute right-0 bottom-0" left={gutter} items={labelItems} transition={transition} reduced={reduced} />
            <div {...scrub.props} className="absolute top-0 right-0 cursor-crosshair rounded-control-xs focus-ring" style={{ ...scrub.props.style, left: gutter, height: plotH }} />
            <ChartTooltip store={store} xOf={tooltipX} width={width} top={TOP} reduced={reduced} className="min-w-36">
              {(i) => {
                const d = data[i];
                if (!d) return null;
                return (
                  <div className="flex flex-col gap-1.5">
                    <p className="text-text-muted">{detail(keys[i])}</p>
                    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-1">
                      <TooltipRow color={color} label={series.label} value={format(valueOf(d, series.key))} />
                      {compare && <TooltipRow color={color} dashed label={compare.label} value={format(valueOf(d, compare.key))} />}
                    </div>
                  </div>
                );
              }}
            </ChartTooltip>
          </>
        )}
      </div>
      <ChartDataTable
        caption={label}
        data={data}
        rowLabel={(_, i) => detail(keys[i])}
        columns={[series, ...(compare ? [compare] : [])].map((s) => ({ label: s.label, value: (d: D) => format(valueOf(d, s.key)) }))}
      />
    </figure>
  );
}

function TooltipRow({ color, dashed = false, label, value }: { color: string; dashed?: boolean; label: string; value: string }) {
  return (
    <>
      <ChartSwatch color={color} shape="line" dashed={dashed} />
      <span className="truncate text-text-secondary">{label}</span>
      <span className="text-right font-medium tabular-nums">{value}</span>
    </>
  );
}
