"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Button, Skeleton } from "antd";
import {
  Clock,
  ExternalLink,
  Plus,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { getDateStrings } from "@/utils/date";

interface RateEntry {
  _id?: string;
  id?: string;
  rateKey: string | Date;
  adDateLabel: string;
  adWeekday: string;
  gold24K_perTola: number;
  silver_perTola: number;
  status: "published" | "draft";
  createdAt: string | Date;
  updatedAt?: string | Date;
}

function toTimestamp(value: string | Date): number {
  const ts = new Date(value).getTime();
  return Number.isNaN(ts) ? 0 : ts;
}

function formatNrs(value: number): string {
  return `NRs. ${value.toLocaleString("en-NP")}`;
}

function formatRateOrPlaceholder(value: number, placeholder: string): string {
  return value > 0 ? formatNrs(value) : `NRs. ${placeholder}`;
}

function KpiCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white p-6 shadow-sm">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#E8CDA0] via-[#F2C96B]/70 to-[#E8CDA0]" />
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <Skeleton.Input active size="small" style={{ width: 96 }} />
          <Skeleton.Input active size="small" style={{ width: 72 }} />
        </div>
        <Skeleton.Avatar active size={40} shape="square" />
      </div>
      <div className="mt-5">
        <Skeleton.Input
          active
          size="large"
          style={{ width: 190, maxWidth: "80%", height: 34 }}
        />
      </div>
      <div className="mt-4 border-t border-[#F3ECE0] pt-3">
        <Skeleton.Input active size="small" style={{ width: 160 }} />
      </div>
    </div>
  );
}

function InsightCardSkeleton() {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
      <div className="flex-1 space-y-2">
        <Skeleton.Input active size="small" style={{ width: 110 }} />
        <Skeleton.Input active size="large" style={{ width: 56, height: 28 }} />
      </div>
      <Skeleton.Button active size="small" style={{ width: 68 }} />
    </div>
  );
}

const CHART_WIDTH = 720;
const CHART_HEIGHT = 280;
const CHART_PAD_LEFT = 64;
const CHART_PAD_RIGHT = 64;
const CHART_PAD_TOP = 20;
const CHART_PAD_BOTTOM = 42;
const CHART_PLOT_WIDTH = CHART_WIDTH - CHART_PAD_LEFT - CHART_PAD_RIGHT;
const CHART_PLOT_HEIGHT = CHART_HEIGHT - CHART_PAD_TOP - CHART_PAD_BOTTOM;

function formatShortDate(value: string): string {
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }
  const parts = value.replace(",", "").split(" ");
  if (parts.length >= 2) {
    return `${parts[0].slice(0, 3)} ${parts[1]}`;
  }
  return value;
}

function formatAxisValue(value: number): string {
  if (value >= 100000) return `${(value / 1000).toFixed(0)}k`;
  if (value >= 1000) return `${(value / 1000).toFixed(2)}k`;
  return Math.round(value).toLocaleString("en-US");
}

function getAxisRange(values: number[]): { min: number; max: number } {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min;
  const padding = span > 0 ? span * 0.15 : Math.max(max * 0.02, 1);
  return { min: min - padding, max: max + padding };
}

function WeeklyRateChart({
  rates,
  isLoading,
}: {
  rates: RateEntry[];
  isLoading: boolean;
}) {
  const weekRates = useMemo(() => {
    const published = rates.filter((rate) => rate.status === "published");
    const source = published.length > 0 ? published : rates;
    return [...source]
      .sort((a, b) => toTimestamp(a.rateKey) - toTimestamp(b.rateKey))
      .slice(-7);
  }, [rates]);

  if (isLoading) {
    return (
      <section className="rounded-2xl border border-[#E8DEC8] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#B87D14]" />
          <h2 className="font-serif text-xl font-bold text-[#3A0A08]">
            Weekly Rate Trend
          </h2>
        </div>
        <Skeleton active paragraph={{ rows: 6 }} />
      </section>
    );
  }

  if (weekRates.length === 0) {
    return (
      <section className="rounded-2xl border border-[#E8DEC8] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-2 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#B87D14]" />
          <h2 className="font-serif text-xl font-bold text-[#3A0A08]">
            Weekly Rate Trend
          </h2>
        </div>
        <p className="py-12 text-center text-sm text-stone-500">
          No published rate history available for the weekly trend yet.
        </p>
      </section>
    );
  }

  const goldValues = weekRates.map((rate) => rate.gold24K_perTola);
  const silverValues = weekRates.map((rate) => rate.silver_perTola);
  const goldRange = getAxisRange(goldValues);
  const silverRange = getAxisRange(silverValues);
  const pointCount = weekRates.length;

  const xFor = (index: number) =>
    pointCount === 1
      ? CHART_PAD_LEFT + CHART_PLOT_WIDTH / 2
      : CHART_PAD_LEFT + (index / (pointCount - 1)) * CHART_PLOT_WIDTH;

  const yFor = (value: number, range: { min: number; max: number }) =>
    CHART_PAD_TOP +
    (1 - (value - range.min) / (range.max - range.min)) * CHART_PLOT_HEIGHT;

  const buildLinePath = (
    values: number[],
    range: { min: number; max: number },
  ) =>
    values
      .map(
        (value, index) =>
          `${index === 0 ? "M" : "L"} ${xFor(index).toFixed(1)} ${yFor(value, range).toFixed(1)}`,
      )
      .join(" ");

  const buildAreaPath = (
    values: number[],
    range: { min: number; max: number },
  ) => {
    if (values.length < 2) return "";
    const baseline = CHART_PAD_TOP + CHART_PLOT_HEIGHT;
    return `${buildLinePath(values, range)} L ${xFor(values.length - 1).toFixed(1)} ${baseline} L ${xFor(0).toFixed(1)} ${baseline} Z`;
  };

  const goldLinePath = buildLinePath(goldValues, goldRange);
  const silverLinePath = buildLinePath(silverValues, silverRange);
  const goldAreaPath = buildAreaPath(goldValues, goldRange);
  const silverAreaPath = buildAreaPath(silverValues, silverRange);
  const latest = weekRates[pointCount - 1];
  const gridSteps = [0, 1, 2, 3, 4];

  return (
    <section className="rounded-2xl border border-[#E8DEC8] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#B87D14]" />
            <h2 className="font-serif text-xl font-bold text-[#3A0A08]">
              Weekly Rate Trend
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-stone-500">
            Gold 24K and Silver per Tola over the last {pointCount}{" "}
            {pointCount === 1 ? "entry" : "entries"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <span className="inline-flex items-center gap-2 text-stone-600">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C9932C]" />
            Gold 24K
            <strong className="tabular-nums text-[#8A611C]">
              {formatNrs(latest.gold24K_perTola)}
            </strong>
          </span>
          <span className="inline-flex items-center gap-2 text-stone-600">
            <span className="h-2.5 w-2.5 rounded-full bg-[#64748B]" />
            Silver
            <strong className="tabular-nums text-slate-700">
              {formatNrs(latest.silver_perTola)}
            </strong>
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          role="img"
          aria-label="Weekly Gold 24K and Silver rate trend per Tola"
          className="h-auto w-full min-w-[560px]"
        >
          <defs>
            <linearGradient id="goldTrendArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D99B26" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#D99B26" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silverTrendArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#64748B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {gridSteps.map((step) => {
            const ratio = step / 4;
            const y = CHART_PAD_TOP + ratio * CHART_PLOT_HEIGHT;
            const goldValue =
              goldRange.max - ratio * (goldRange.max - goldRange.min);
            const silverValue =
              silverRange.max - ratio * (silverRange.max - silverRange.min);
            return (
              <g key={step}>
                <line
                  x1={CHART_PAD_LEFT}
                  y1={y}
                  x2={CHART_WIDTH - CHART_PAD_RIGHT}
                  y2={y}
                  stroke="#EFE7D6"
                  strokeWidth="1"
                />
                <text
                  x={CHART_PAD_LEFT - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#8A611C"
                  fontSize="11"
                >
                  {formatAxisValue(goldValue)}
                </text>
                <text
                  x={CHART_WIDTH - CHART_PAD_RIGHT + 8}
                  y={y + 4}
                  textAnchor="start"
                  fill="#64748B"
                  fontSize="11"
                >
                  {formatAxisValue(silverValue)}
                </text>
              </g>
            );
          })}

          {goldAreaPath && (
            <path d={goldAreaPath} fill="url(#goldTrendArea)" />
          )}
          {silverAreaPath && (
            <path d={silverAreaPath} fill="url(#silverTrendArea)" />
          )}

          <path
            d={goldLinePath}
            fill="none"
            stroke="#C9932C"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={silverLinePath}
            fill="none"
            stroke="#64748B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {weekRates.map((rate, index) => {
            const x = xFor(index);
            const goldY = yFor(rate.gold24K_perTola, goldRange);
            const silverY = yFor(rate.silver_perTola, silverRange);
            return (
              <g key={`point-${String(rate.rateKey)}-${index}`}>
                <circle
                  cx={x}
                  cy={goldY}
                  r="4"
                  fill="#FFFFFF"
                  stroke="#C9932C"
                  strokeWidth="2.5"
                >
                  <title>{`${rate.adDateLabel} Gold 24K: ${formatNrs(rate.gold24K_perTola)}`}</title>
                </circle>
                <circle
                  cx={x}
                  cy={silverY}
                  r="4"
                  fill="#FFFFFF"
                  stroke="#64748B"
                  strokeWidth="2.5"
                >
                  <title>{`${rate.adDateLabel} Silver: ${formatNrs(rate.silver_perTola)}`}</title>
                </circle>
                <text
                  x={x}
                  y={CHART_HEIGHT - 14}
                  textAnchor="middle"
                  fill="#78716C"
                  fontSize="11"
                >
                  {formatShortDate(rate.adDateLabel)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const todayStrings = useMemo(() => getDateStrings(new Date()), []);

  const { data: ratesData, isLoading } = useQuery({
    queryKey: ["admin-rates"],
    queryFn: async () => {
      const res = await fetch("/api/admin/rates?limit=100", {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch rates");
      return res.json();
    },
    refetchInterval: 60_000,
  });

  const rates = useMemo<RateEntry[]>(
    () => (Array.isArray(ratesData?.data) ? ratesData.data : []),
    [ratesData],
  );
  const total: number =
    typeof ratesData?.total === "number" ? ratesData.total : rates.length;

  const publishedCount = useMemo(
    () => rates.filter((r) => r.status === "published").length,
    [rates],
  );
  const draftCount = rates.length - publishedCount;

  const latestPublishedRate = useMemo(
    () =>
      [...rates]
        .filter((rate) => rate.status === "published")
        .sort((a, b) => toTimestamp(b.rateKey) - toTimestamp(a.rateKey))[0],
    [rates],
  );

  const { english } = todayStrings;

  const activeGoldTola = latestPublishedRate?.gold24K_perTola ?? 0;
  const activeSilverTola = latestPublishedRate?.silver_perTola ?? 0;
  const activeAdDate = latestPublishedRate?.adDateLabel ?? english;

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2B1412]">
      {/* Compact Executive Header */}
      <div className="relative overflow-hidden border-b border-[#D99B26]/35 bg-gradient-to-r from-[#3A0A08] via-[#4A0E0E] to-[#5C1A12] text-white shadow-md">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D99B26]/15 blur-2xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#F2C96B] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C96B]/25 bg-white/8 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.18em] text-[#F6DF9F] backdrop-blur-sm">
                <Sparkles className="h-3 w-3" />
                D SQUARE JEWELLERS • ADMIN STUDIO
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h1 className="font-serif text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Daily Rate Command Center
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F2C96B]/20 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#F5E6C8]/85">
                  <Clock className="h-3 w-3 text-[#F2C96B]" />
                  {english}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Live Site
              </Link>
              <Button
                type="primary"
                icon={<Plus className="h-3.5 w-3.5" />}
                onClick={() => router.push("/admin/rates")}
                className="!h-9 !rounded-lg !border-none !bg-gradient-to-r !from-[#C9932C] !to-[#E5B84B] !px-4 !text-xs !font-semibold !text-[#2B1412] !shadow-sm transition hover:!from-[#D8A136] hover:!to-[#F0C860]"
              >
                Add / Update Today&apos;s Rate
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Metallic Gold & Silver KPI Grid */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {isLoading ? (
            Array.from({ length: 2 }).map((_, index) => (
              <KpiCardSkeleton key={index} />
            ))
          ) : (
            <>
          {/* Gold 24K Per Tola */}
          <div className="group relative overflow-hidden rounded-2xl border border-[#E5C67E] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#B87D14] via-[#E8B84B] to-[#C9932C]" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8A611C]">
                  Gold 24K
                </p>
                <p className="mt-0.5 text-xs text-stone-500">
                  Per Tola (11.664 g)
                </p>
              </div>
              <Image
                src="/images/gold-bar.png"
                alt="Gold bars"
                width={1376}
                height={768}
                className="h-14 w-auto shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(74,14,14,0.18)]"
              />
            </div>
            <p className="mt-5 font-serif text-2xl font-bold tabular-nums text-[#3A0A08] sm:text-3xl">
              {formatRateOrPlaceholder(activeGoldTola, "XXXXXX")}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-amber-100 pt-3 text-xs text-stone-500">
              <span>Active: {activeAdDate}</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {latestPublishedRate ? "Live" : "Fallback"}
              </span>
            </div>
          </div>

          {/* Silver Per Tola */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-slate-400 via-slate-300 to-slate-500" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">
                  Silver
                </p>
                <p className="mt-0.5 text-xs text-stone-500">
                  Per Tola (11.664 g)
                </p>
              </div>
              <Image
                src="/images/sliver-bar.png"
                alt="Silver bars"
                width={1376}
                height={768}
                className="h-14 w-auto shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(74,14,14,0.18)]"
              />
            </div>
            <p className="mt-5 font-serif text-2xl font-bold tabular-nums text-[#2B1412] sm:text-3xl">
              {formatRateOrPlaceholder(activeSilverTola, "XXXX")}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-stone-500">
              <span>Active: {activeAdDate}</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {latestPublishedRate ? "Live" : "Fallback"}
              </span>
            </div>
          </div>

            </>
          )}
        </section>

        <WeeklyRateChart rates={rates} isLoading={isLoading} />

        {/* Secondary Insights Strip */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <InsightCardSkeleton key={index} />
            ))
          ) : (
            <>
          <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                Total Records
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#3A0A08]">
                {total}
              </p>
            </div>
            <span className="rounded-lg bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#4A0E0E]">
              History
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                Published Entries
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-700">
                {publishedCount}
              </p>
            </div>
            <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              Public
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                Pending Drafts
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-amber-700">
                {draftCount}
              </p>
            </div>
            <span className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
              Unpublished
            </span>
          </div>
            </>
          )}
        </section>

      </main>
    </div>
  );
}
