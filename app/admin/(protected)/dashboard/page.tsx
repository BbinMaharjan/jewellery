"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Popconfirm, Skeleton, Tooltip, message } from "antd";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Coins,
  ExternalLink,
  Gem,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { getDateStrings } from "@/utils/nepali-date";

interface RateEntry {
  _id?: string;
  id?: string;
  rateKey: string | Date;
  adDateLabel: string;
  adWeekday: string;
  bsDateLabel: string;
  bsWeekday: string;
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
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

export default function DashboardPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "published" | "draft"
  >("all");
  const [todayStrings, setTodayStrings] = useState<{
    english: string;
    nepali: string;
  }>({
    english: "Today",
    nepali: "आज",
  });

  useEffect(() => {
    setTodayStrings(getDateStrings(new Date()));
  }, []);

  const {
    data: ratesData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["admin-rates"],
    queryFn: async () => {
      const res = await fetch("/api/admin/rates", {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch rates");
      return res.json();
    },
    refetchInterval: 60_000,
  });

  const publishMutation = useMutation({
    mutationFn: async (rateId: string) => {
      const res = await fetch(`/api/admin/rates/${rateId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: "published" }),
      });
      if (!res.ok) throw new Error("Failed to publish rate");
      return res.json();
    },
    onSuccess: () => {
      message.success("Rate published to landing page");
      queryClient.invalidateQueries({ queryKey: ["admin-rates"] });
    },
    onError: () => {
      message.error("Could not publish rate");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (rateId: string) => {
      const res = await fetch(`/api/admin/rates/${rateId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete rate");
      return res.json();
    },
    onSuccess: () => {
      message.success("Rate entry deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-rates"] });
    },
    onError: () => {
      message.error("Could not delete rate");
    },
  });

  const rates: RateEntry[] = Array.isArray(ratesData?.data)
    ? ratesData.data
    : [];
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

  const filteredRates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rates.filter((rate) => {
      const matchesStatus =
        statusFilter === "all" || rate.status === statusFilter;
      const matchesSearch =
        !q ||
        rate.adDateLabel.toLowerCase().includes(q) ||
        rate.bsDateLabel.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [rates, searchQuery, statusFilter]);

  const { english, nepali } = todayStrings;

  const activeGoldTola = latestPublishedRate?.gold24K_perTola ?? 196200;
  const activeGold10g = latestPublishedRate?.gold24K_per10Gram ?? 168500;
  const activeSilverTola = latestPublishedRate?.silver_perTola ?? 2150;
  const activeSilver10g = latestPublishedRate?.silver_per10Gram ?? 1842;
  const activeAdDate = latestPublishedRate?.adDateLabel ?? english;
  const activeBsDate = latestPublishedRate?.bsDateLabel ?? nepali;

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2B1412]">
      {/* Luxury Executive Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#3A0A08] via-[#4A0E0E] to-[#631410] text-white shadow-lg">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D99B26]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B87D14] via-[#F2C96B] to-[#B87D14]" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2C96B]/30 bg-white/10 px-3 py-1 text-xs font-medium tracking-wider text-[#F6DF9F] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />D SQUARE JEWELLERS • ADMIN
                STUDIO
              </div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Daily Rate Command Center
              </h1>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[#F5E6C8]/90">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#F2C96B]" />
                  {english}
                </span>
                <span className="hidden text-[#F2C96B]/50 sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-[#F2C96B]" />
                  {nepali}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <ExternalLink className="h-4 w-4" />
                View Live Site
              </Link>
              <Button
                type="primary"
                size="large"
                icon={<Plus className="h-4 w-4" />}
                onClick={() => router.push("/admin/rates")}
                className="!h-11 !rounded-xl !border-none !bg-gradient-to-r !from-[#C9932C] !to-[#E5B84B] !px-5 !font-semibold !text-[#2B1412] !shadow-md transition hover:!from-[#D8A136] hover:!to-[#F0C860]"
              >
                Add / Update Today&apos;s Rate
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Metallic Gold & Silver KPI Grid */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-[#B87D14]">
                <Coins className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-5 font-serif text-2xl font-bold tabular-nums text-[#3A0A08] sm:text-3xl">
              {formatNrs(activeGoldTola)}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-amber-100 pt-3 text-xs text-stone-500">
              <span>Active: {activeBsDate}</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {latestPublishedRate ? "Live" : "Fallback"}
              </span>
            </div>
          </div>

          {/* Gold 24K Per 10 Grams */}
          <div className="group relative overflow-hidden rounded-2xl border border-[#E5C67E] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C9932C] via-[#F2C96B] to-[#B87D14]" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8A611C]">
                  Gold 24K
                </p>
                <p className="mt-0.5 text-xs text-stone-500">Per 10 Grams</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-[#B87D14]">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-5 font-serif text-2xl font-bold tabular-nums text-[#3A0A08] sm:text-3xl">
              {formatNrs(activeGold10g)}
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
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <Gem className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-5 font-serif text-2xl font-bold tabular-nums text-[#2B1412] sm:text-3xl">
              {formatNrs(activeSilverTola)}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-stone-500">
              <span>Active: {activeBsDate}</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {latestPublishedRate ? "Live" : "Fallback"}
              </span>
            </div>
          </div>

          {/* Silver Per 10 Grams */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-slate-500 via-slate-300 to-slate-400" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">
                  Silver
                </p>
                <p className="mt-0.5 text-xs text-stone-500">Per 10 Grams</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-5 font-serif text-2xl font-bold tabular-nums text-[#2B1412] sm:text-3xl">
              {formatNrs(activeSilver10g)}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-stone-500">
              <span>Active: {activeAdDate}</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {latestPublishedRate ? "Live" : "Fallback"}
              </span>
            </div>
          </div>
        </section>

        {/* Secondary Insights Strip */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
        </section>

        {/* Recent Rate Entries Table Card */}
        <section className="overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#EFE7D6] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#3A0A08]">
                Recent Rate Entries
              </h2>
              <p className="mt-0.5 text-xs text-stone-500">
                Showing {filteredRates.length} of {total} daily market logs
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search Input */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search AD or BS date..."
                  className="w-52 rounded-xl border border-stone-200 bg-[#FAF8F4] py-2 pl-9 pr-3 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#C9932C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9932C]/20"
                />
              </div>

              {/* Filter Pills */}
              <div className="inline-flex rounded-xl border border-stone-200 bg-[#FAF8F4] p-1">
                {(["all", "published", "draft"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                      statusFilter === tab
                        ? "bg-[#4A0E0E] text-white shadow-xs"
                        : "text-stone-600 hover:text-[#4A0E0E]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <Link
                href="/admin/rates"
                className="text-sm font-semibold text-[#4A0E0E] transition hover:text-[#C9932C]"
              >
                Manage All →
              </Link>
            </div>
          </div>

          {isLoading ? (
            <div className="p-6">
              <Skeleton active paragraph={{ rows: 5 }} />
            </div>
          ) : isError ? (
            <div className="py-12 text-center text-sm text-red-600">
              Failed to load rate entries. Please refresh the page.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#EFE7D6] text-sm">
                <thead>
                  <tr className="bg-[#FBF8F1] text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
                    <th className="px-6 py-3.5">Date (AD / BS)</th>
                    <th className="px-4 py-3.5 text-right">Gold / Tola</th>
                    <th className="px-4 py-3.5 text-right">Gold / 10g</th>
                    <th className="px-4 py-3.5 text-right">Silver / Tola</th>
                    <th className="px-4 py-3.5 text-right">Silver / 10g</th>
                    <th className="px-4 py-3.5 text-center">Status</th>
                    <th className="px-4 py-3.5">Updated</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3ECE0]">
                  {filteredRates.map((rate) => {
                    const rowId = rate.id || rate._id || String(rate.rateKey);
                    const updatedDate = new Date(
                      rate.updatedAt || rate.createdAt,
                    );

                    return (
                      <tr
                        key={rowId}
                        className="transition-colors hover:bg-[#FAF6EE]/80"
                      >
                        <td className="px-6 py-4">
                          <p className="font-semibold text-[#3A0A08]">
                            {rate.adDateLabel}
                          </p>
                          <p className="text-xs text-stone-500">
                            {rate.bsDateLabel}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums text-[#8A611C]">
                          {formatNrs(rate.gold24K_perTola)}
                        </td>
                        <td className="px-4 py-4 text-right tabular-nums text-stone-700">
                          {formatNrs(rate.gold24K_per10Gram)}
                        </td>
                        <td className="px-4 py-4 text-right font-semibold tabular-nums text-slate-700">
                          {formatNrs(rate.silver_perTola)}
                        </td>
                        <td className="px-4 py-4 text-right tabular-nums text-stone-700">
                          {formatNrs(rate.silver_per10Gram)}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              rate.status === "published"
                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                                : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                rate.status === "published"
                                  ? "bg-emerald-500"
                                  : "bg-amber-500"
                              }`}
                            />
                            {rate.status === "published"
                              ? "Published"
                              : "Draft"}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-xs text-stone-500">
                          {Number.isNaN(updatedDate.getTime())
                            ? "—"
                            : updatedDate.toLocaleDateString("en-NP")}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1.5">
                            <Tooltip title="Edit rate">
                              <button
                                type="button"
                                onClick={() =>
                                  router.push(`/admin/rates/${rowId}/edit`)
                                }
                                className="rounded-lg p-2 text-[#4A0E0E] transition hover:bg-[#F6E6CE]"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                            </Tooltip>

                            {rate.status !== "published" && (
                              <Tooltip title="Publish rate">
                                <button
                                  type="button"
                                  disabled={publishMutation.isPending}
                                  onClick={() => publishMutation.mutate(rowId)}
                                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:opacity-50"
                                >
                                  Publish
                                </button>
                              </Tooltip>
                            )}

                            <Popconfirm
                              title="Delete this rate entry?"
                              description="This action cannot be undone."
                              okText="Delete"
                              okButtonProps={{ danger: true }}
                              onConfirm={() => deleteMutation.mutate(rowId)}
                            >
                              <Tooltip title="Delete rate">
                                <button
                                  type="button"
                                  disabled={deleteMutation.isPending}
                                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </Tooltip>
                            </Popconfirm>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredRates.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-12 text-center">
                        <p className="font-medium text-stone-600">
                          No rate entries found
                        </p>
                        <p className="mt-1 text-xs text-stone-400">
                          Try clearing your search filter or add a new daily
                          rate.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
