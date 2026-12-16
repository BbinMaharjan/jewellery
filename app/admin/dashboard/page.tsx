"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Card, message } from "antd";
import { Clock } from "lucide-react";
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

interface LatestRates {
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  status: "published" | "draft";
  adDateLabel: string;
  bsDateLabel: string;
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
      message.success("Rate published");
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
      message.success("Rate deleted");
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

  const latestPublishedRate = [...rates]
    .filter((rate) => rate.status === "published")
    .sort((a, b) => toTimestamp(b.rateKey) - toTimestamp(a.rateKey))[0];

  const { english, nepali } = getDateStrings(new Date());

  const latestRates: LatestRates = {
    gold24K_perTola: latestPublishedRate
      ? latestPublishedRate.gold24K_perTola
      : 196200,
    gold24K_per10Gram: latestPublishedRate
      ? latestPublishedRate.gold24K_per10Gram
      : 168500,
    silver_perTola: latestPublishedRate
      ? latestPublishedRate.silver_perTola
      : 2150,
    silver_per10Gram: latestPublishedRate
      ? latestPublishedRate.silver_per10Gram
      : 1842,
    status: latestPublishedRate ? latestPublishedRate.status : "draft",
    adDateLabel: latestPublishedRate?.adDateLabel ?? english,
    bsDateLabel: latestPublishedRate?.bsDateLabel ?? nepali,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Rate Summary Banner */}
      <div className="bg-white border-b border-[#D1D5DB] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card
              style={{
                background: "#F6E6CE",
                border: "1px solid rgba(217, 155, 38, 0.4)",
                borderRadius: "8px",
              }}
            >
              <p className="text-xs font-semibold text-[#4A0E0E]/80 uppercase tracking-wider mb-2">
                Gold 24K (Per Tola)
              </p>
              <Card.Meta
                title={
                  <span className="text-xl font-bold text-[#4A0E0E]">
                    {formatNrs(latestRates.gold24K_perTola)}
                  </span>
                }
                description="Per Tola (11.664 g)"
              />
            </Card>

            <Card
              style={{
                background: "#F6E6CE",
                border: "1px solid rgba(217, 155, 38, 0.4)",
                borderRadius: "8px",
              }}
            >
              <p className="text-xs font-semibold text-[#4A0E0E]/80 uppercase tracking-wider mb-2">
                Gold 24K (Per 10g)
              </p>
              <Card.Meta
                title={
                  <span className="text-xl font-bold text-[#4A0E0E]">
                    {formatNrs(latestRates.gold24K_per10Gram)}
                  </span>
                }
                description="Per 10 Grams"
              />
            </Card>

            <Card
              style={{
                background: "#F6E6CE",
                border: "1px solid rgba(184, 188, 194, 0.5)",
                borderRadius: "8px",
              }}
            >
              <p className="text-xs font-semibold text-[#4A0E0E]/80 uppercase tracking-wider mb-2">
                Silver (Per Tola)
              </p>
              <Card.Meta
                title={
                  <span className="text-xl font-bold text-[#4A0E0E]">
                    {formatNrs(latestRates.silver_perTola)}
                  </span>
                }
                description="Per Tola (11.664 g)"
              />
            </Card>

            <Card
              style={{
                background: "#F6E6CE",
                border: "1px solid rgba(184, 188, 194, 0.5)",
                borderRadius: "8px",
              }}
            >
              <p className="text-xs font-semibold text-[#4A0E0E]/80 uppercase tracking-wider mb-2">
                Silver (Per 10g)
              </p>
              <Card.Meta
                title={
                  <span className="text-xl font-bold text-[#4A0E0E]">
                    {formatNrs(latestRates.silver_per10Gram)}
                  </span>
                }
                description="Per 10 Grams"
              />
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Live Date & BS Card */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#4A0E0E] mt-1 shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-[#4A0E0E]/80 mb-1">Live Date</p>
                <p className="text-lg font-bold text-[#4A0E0E]">{english}</p>
                <p className="text-sm text-[#4A0E0E]/80">{nepali}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 mt-4">
              <svg
                className="w-5 h-5 text-[#4A0E0E] mt-1 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <rect x="3" y="4" width="18" height="17" rx="2.5" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <rect
                  x="6.5"
                  y="12"
                  width="2"
                  height="2"
                  fill="#4A0E0E"
                  stroke="none"
                />
                <rect
                  x="11"
                  y="12"
                  width="2"
                  height="2"
                  fill="#4A0E0E"
                  stroke="none"
                />
                <rect
                  x="15.5"
                  y="12"
                  width="2"
                  height="2"
                  fill="#4A0E0E"
                  stroke="none"
                />
              </svg>
              <div className="flex-1">
                <p className="text-sm text-[#4A0E0E]/80 mb-1">
                  Active Published Date
                </p>
                <p className="text-lg font-bold text-[#4A0E0E]">
                  {latestRates.bsDateLabel}
                </p>
                <p className="text-sm text-[#4A0E0E]/80">
                  {latestRates.adDateLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-base text-[#4A0E0E] mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Button
                onClick={() => router.push("/admin/rates/new")}
                type="primary"
                className="w-full h-10 rounded-lg font-medium text-white bg-[#4A0E0E] hover:bg-[#3A0C0C]"
              >
                + Add / Update Today&apos;s Rate
              </Button>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full py-2.5 px-3 rounded-lg font-medium text-white bg-[#6B46C1] hover:bg-[#5B3FC2] transition-colors"
              >
                View Live Landing Page
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Rate Entries Table */}
        <div className="mt-6 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#D1D5DB] flex items-center justify-between">
            <h3 className="font-semibold text-base text-[#1F2937]">
              Recent Rate Entries ({total} entries)
            </h3>
            <Link
              href="/admin/rates"
              className="text-sm font-medium text-[#4A0E0E] hover:underline"
            >
              Manage All →
            </Link>
          </div>

          {isLoading ? (
            <div className="py-8 text-center text-sm text-[#6B7280]">
              Loading rate entries...
            </div>
          ) : isError ? (
            <div className="py-8 text-center text-sm text-red-600">
              Failed to load rate entries. Please refresh.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#E5E7EB]">
                <thead>
                  <tr className="text-left text-xs text-[#6B7280] uppercase tracking-wider bg-gray-50">
                    <th className="py-3 px-4">AD Date</th>
                    <th className="py-3 px-4">BS Date</th>
                    <th className="py-3 px-4">Gold / Tola</th>
                    <th className="py-3 px-4">Gold / 10g</th>
                    <th className="py-3 px-4">Silver / Tola</th>
                    <th className="py-3 px-4">Silver / 10g</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Last Updated</th>
                    <th className="py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {rates.map((rate) => {
                    const rowId = rate.id || rate._id || String(rate.rateKey);
                    const updatedDate = new Date(
                      rate.updatedAt || rate.createdAt,
                    );

                    return (
                      <tr
                        key={rowId}
                        className="hover:bg-[#F6E6CE]/60 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-medium text-[#4A0E0E]">
                          {rate.adDateLabel}
                        </td>
                        <td className="py-3.5 px-4">{rate.bsDateLabel}</td>
                        <td className="py-3.5 px-4">
                          {formatNrs(rate.gold24K_perTola)}
                        </td>
                        <td className="py-3.5 px-4">
                          {formatNrs(rate.gold24K_per10Gram)}
                        </td>
                        <td className="py-3.5 px-4">
                          {formatNrs(rate.silver_perTola)}
                        </td>
                        <td className="py-3.5 px-4">
                          {formatNrs(rate.silver_per10Gram)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              rate.status === "published"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {rate.status.charAt(0).toUpperCase() +
                              rate.status.slice(1)}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-sm text-[#6B7280]">
                          {Number.isNaN(updatedDate.getTime())
                            ? "—"
                            : updatedDate.toLocaleDateString("en-NP")}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                router.push(`/admin/rates/${rowId}/edit`)
                              }
                              className="text-[#4A0E0E] hover:text-[#3A0C0C] font-medium text-sm"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              disabled={
                                rate.status === "published" ||
                                publishMutation.isPending
                              }
                              onClick={() => publishMutation.mutate(rowId)}
                              className={`text-[#1A73E8] hover:text-[#1e40af] font-medium text-sm ${
                                rate.status === "published"
                                  ? "opacity-50 cursor-not-allowed"
                                  : ""
                              }`}
                            >
                              {rate.status === "published"
                                ? "Published"
                                : "Publish"}
                            </button>
                            <button
                              type="button"
                              disabled={deleteMutation.isPending}
                              onClick={() => deleteMutation.mutate(rowId)}
                              className="text-[#EF4444] hover:text-[#b91c1c] font-medium text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {rates.length === 0 && (
                    <tr>
                      <td
                        colSpan={9}
                        className="py-6 text-center text-[#6B7280]"
                      >
                        No rate entries found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
