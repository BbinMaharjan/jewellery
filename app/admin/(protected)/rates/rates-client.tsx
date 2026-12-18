"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button as AntdButton,
  Input as AntdInput,
  Modal,
  Pagination,
  Select as AntdSelect,
  Skeleton,
  message,
} from "antd";
import { formatDateInput, getRateDateLabels } from "@/utils/date";
import {
  CalendarDays,
  CheckCircle2,
  Coins,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";

interface RateEntry {
  _id?: string;
  id?: string;
  rateKey: string | Date;
  adDateLabel: string;
  adWeekday: string;
  gold24K_perTola: number;
  silver_perTola: number;
  status: "published" | "draft";
  remarks?: string;
  createdAt: string | Date;
  updatedAt?: string | Date;
}

const rateFormSchema = z.object({
  rateKey: z.string().min(1, "Date is required"),
  adDateLabel: z.string().min(1, "AD date label is required"),
  adWeekday: z.string().min(1, "Weekday is required"),
  gold24K_perTola: z.string().regex(/^\d+$/, "Must be a positive whole number"),
  silver_perTola: z.string().regex(/^\d+$/, "Must be a positive whole number"),
  status: z.enum(["published", "draft"]),
  remarks: z.string().optional(),
});

type RateFormValues = z.infer<typeof rateFormSchema>;

function getRowId(rate: RateEntry): string {
  return rate.id || rate._id || String(rate.rateKey);
}

const RATE_PAGE_SIZE = 9;

function formatNrs(value: number): string {
  return `NRs. ${value.toLocaleString("en-NP")}`;
}

function formatUpdatedDate(rate: RateEntry): string {
  const d = new Date(rate.updatedAt || rate.createdAt);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-NP");
}

function buildDefaultFormValues(): RateFormValues {
  const today = new Date();
  const labels = getRateDateLabels(today);

  return {
    rateKey: formatDateInput(today),
    adDateLabel: labels?.adDateLabel ?? "",
    adWeekday: labels?.adWeekday ?? "",
    gold24K_perTola: "196200",
    silver_perTola: "2150",
    status: "published",
    remarks: "",
  };
}

function RateStatSkeleton() {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
      <div className="flex-1 space-y-2">
        <Skeleton.Input active size="small" style={{ width: 104 }} />
        <Skeleton.Input active size="large" style={{ width: 56, height: 28 }} />
      </div>
      <Skeleton.Avatar active size={40} shape="square" />
    </div>
  );
}

export default function RatesClient() {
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

  const rates = useMemo<RateEntry[]>(
    () => (Array.isArray(ratesData?.data) ? ratesData.data : []),
    [ratesData],
  );
  const total: number =
    typeof ratesData?.total === "number" ? ratesData.total : rates.length;

  const [formMode, setFormMode] = useState<"add" | "edit">("add");
  const [editingRate, setEditingRate] = useState<RateEntry | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<RateEntry | null>(null);
  const [statusTarget, setStatusTarget] = useState<RateEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<
    "All" | "Published" | "Draft"
  >("All");
  const [currentPage, setCurrentPage] = useState(1);

  const initialFormValues = useMemo(() => buildDefaultFormValues(), []);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RateFormValues>({
    resolver: zodResolver(rateFormSchema),
    defaultValues: initialFormValues,
  });

  useEffect(() => {
    if (!showForm) return;
    if (formMode === "edit" && editingRate) {
      const normalizedDate =
        typeof editingRate.rateKey === "string"
          ? editingRate.rateKey.slice(0, 10)
          : new Date(editingRate.rateKey).toISOString().slice(0, 10);
      const labels = getRateDateLabels(normalizedDate);

      reset({
        rateKey: normalizedDate,
        adDateLabel: labels?.adDateLabel || editingRate.adDateLabel,
        adWeekday: labels?.adWeekday || editingRate.adWeekday,
        gold24K_perTola: String(editingRate.gold24K_perTola),
        silver_perTola: String(editingRate.silver_perTola),
        status: editingRate.status,
        remarks: editingRate.remarks ?? "",
      });
    } else {
      reset(buildDefaultFormValues());
    }
  }, [showForm, formMode, editingRate, reset]);

  const handleRateDateChange = (value: string) => {
    const labels = getRateDateLabels(value);
    if (!labels) return;

    setValue("adDateLabel", labels.adDateLabel, { shouldValidate: true });
    setValue("adWeekday", labels.adWeekday, { shouldValidate: true });
  };

  const saveMutation = useMutation({
    mutationFn: async (data: RateFormValues) => {
      const payload = {
        ...data,
        gold24K_perTola: Number(data.gold24K_perTola),
        silver_perTola: Number(data.silver_perTola),
      };

      const isEdit = formMode === "edit" && editingRate;
      const targetId = editingRate ? getRowId(editingRate) : "";
      const url = isEdit ? `/api/admin/rates/${targetId}` : "/api/admin/rates";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const body = await res.json();
      if (!res.ok || body?.success === false) {
        throw new Error(
          body?.message || body?.error || "Failed to save rate entry",
        );
      }
      return body;
    },
    onSuccess: () => {
      message.success(
        formMode === "add"
          ? "Rate saved successfully!"
          : "Rate updated successfully!",
      );
      setShowForm(false);
      setEditingRate(null);
      queryClient.invalidateQueries({ queryKey: ["admin-rates"] });
      router.refresh();
    },
    onError: (err: Error) => {
      message.error(err.message || "Failed to save rate entry");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/rates/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete rate entry");
      return res.json();
    },
    onSuccess: () => {
      message.success("Rate deleted successfully!");
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ["admin-rates"] });
      router.refresh();
    },
    onError: () => {
      message.error("Failed to delete rate entry");
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({
      id,
      nextStatus,
    }: {
      id: string;
      nextStatus: "published" | "draft";
    }) => {
      const res = await fetch(`/api/admin/rates/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      return res.json();
    },
    onSuccess: () => {
      message.success("Rate status updated successfully!");
      setStatusTarget(null);
      queryClient.invalidateQueries({ queryKey: ["admin-rates"] });
      router.refresh();
    },
    onError: () => {
      message.error("Failed to update status");
    },
  });

  const openAddModal = () => {
    setFormMode("add");
    setEditingRate(null);
    setShowForm(true);
  };

  const openEditModal = (rate: RateEntry) => {
    setFormMode("edit");
    setEditingRate(rate);
    setShowForm(true);
  };

  const publishedCount = useMemo(
    () => rates.filter((r) => r.status === "published").length,
    [rates],
  );
  const draftCount = rates.length - publishedCount;

  const filteredRates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rates.filter((rate) => {
      const matchesSearch = q === "" || rate.adDateLabel.toLowerCase().includes(q);

      const matchesFilter =
        selectedFilter === "All" ||
        (selectedFilter === "Published" && rate.status === "published") ||
        (selectedFilter === "Draft" && rate.status === "draft");

      return matchesSearch && matchesFilter;
    });
  }, [rates, searchQuery, selectedFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRates.length / RATE_PAGE_SIZE),
  );
  const activePage = Math.min(currentPage, totalPages);
  const paginatedRates = filteredRates.slice(
    (activePage - 1) * RATE_PAGE_SIZE,
    activePage * RATE_PAGE_SIZE,
  );

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2B1412]">
      {/* Compact Executive Header Banner */}
      <div className="relative overflow-hidden border-b border-[#D99B26]/35 bg-gradient-to-r from-[#3A0A08] via-[#4A0E0E] to-[#5C1A12] text-white shadow-md">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D99B26]/15 blur-2xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#F2C96B] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C96B]/25 bg-white/8 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.18em] text-[#F6DF9F] backdrop-blur-sm">
                <Sparkles className="h-3 w-3" />
                RATE LEDGER • D SQUARE JEWELLERS
              </div>
              <h1 className="font-serif text-xl font-bold tracking-tight text-white sm:text-2xl">
                Daily Rate Management
              </h1>
              <p className="text-xs text-[#F5E6C8]/80 sm:text-[13px]">
                Add, edit, publish, or archive daily Gold 24K and Silver market
                rates.
              </p>
            </div>

            <AntdButton
              type="primary"
              icon={<Plus className="h-3.5 w-3.5" />}
              onClick={openAddModal}
              className="!h-9 !rounded-lg !border-none !bg-gradient-to-r !from-[#C9932C] !to-[#E5B84B] !px-4 !text-xs !font-semibold !text-[#2B1412] !shadow-sm transition hover:!from-[#D8A136] hover:!to-[#F0C860]"
            >
              Add Daily Rate
            </AntdButton>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick Stats Strip */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <RateStatSkeleton key={index} />
            ))
          ) : (
            <>
          <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                Total Entries
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#3A0A08]">
                {total}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#4A0E0E]">
              <CalendarDays className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                Published Rates
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-700">
                {publishedCount}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E8DEC8] bg-white px-5 py-4 shadow-xs">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                Draft Entries
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-amber-700">
                {draftCount}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Coins className="h-5 w-5" />
            </div>
          </div>
            </>
          )}
        </section>

        {/* Rates Card View */}
        <section className="overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-[#EFE7D6] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex-1 sm:max-w-sm">
              <AntdInput
                size="large"
                prefix={<Search className="mr-1 h-4 w-4 text-stone-400" />}
                placeholder="Search by AD date..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                allowClear
                className="!rounded-xl"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <AntdSelect
                size="large"
                value={selectedFilter}
                onChange={(val) => {
                  setSelectedFilter(val as "All" | "Published" | "Draft");
                  setCurrentPage(1);
                }}
                className="w-40"
                options={[
                  { label: "All Statuses", value: "All" },
                  { label: "Published", value: "Published" },
                  { label: "Draft", value: "Draft" },
                ]}
              />
              {isLoading ? (
                <Skeleton.Input active size="small" style={{ width: 110 }} />
              ) : (
                <span className="text-xs text-stone-500">
                  Showing {filteredRates.length} of {total}
                </span>
              )}
            </div>
          </div>

          <div className="p-4 sm:p-5">
            {isError && (
              <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                Failed to load rates. Please refresh the page.
              </p>
            )}
            {isLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-[#E8DEC8] bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Skeleton.Input
                        active
                        size="small"
                        style={{ width: 132 }}
                      />
                      <Skeleton.Button
                        active
                        size="small"
                        style={{ width: 76 }}
                      />
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <Skeleton.Input
                        active
                        block
                        style={{ height: 58 }}
                      />
                      <Skeleton.Input
                        active
                        block
                        style={{ height: 58 }}
                      />
                    </div>
                    <div className="mt-4 border-t border-[#F1E9DA] pt-3">
                      <Skeleton.Input
                        active
                        size="small"
                        style={{ width: 110 }}
                      />
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Skeleton.Button
                        active
                        size="small"
                        style={{ width: 62 }}
                      />
                      <Skeleton.Button
                        active
                        size="small"
                        style={{ width: 92 }}
                      />
                      <Skeleton.Button
                        active
                        size="small"
                        style={{ width: 68 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredRates.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E0D2B8] bg-[#FDFBF7] px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF0DC] text-[#B87D14]">
                  <CalendarDays className="h-6 w-6" />
                </div>
                <p className="mt-3 font-serif text-lg font-bold text-[#3A0A08]">
                  No rate entries found
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-stone-500">
                  {searchQuery.trim() || selectedFilter !== "All"
                    ? "Try adjusting your search or status filter."
                    : "Add your first daily Gold and Silver rate to get started."}
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {paginatedRates.map((rate) => (
                    <article
                      key={getRowId(rate)}
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#D9B46A] hover:shadow-md"
                    >
                      <div
                        className={`absolute inset-x-0 top-0 h-1 ${
                          rate.status === "published"
                            ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                            : "bg-gradient-to-r from-amber-300 to-amber-500"
                        }`}
                      />

                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B08A4A]">
                            Rate Date
                          </p>
                          <h3
                            className="mt-0.5 truncate font-serif text-lg font-bold text-[#3A0A08]"
                            title={rate.adDateLabel}
                          >
                            {rate.adDateLabel}
                          </h3>
                          {rate.adWeekday && (
                            <p className="text-xs text-stone-500">
                              {rate.adWeekday}
                            </p>
                          )}
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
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
                          {rate.status === "published" ? "Published" : "Draft"}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-amber-200/70 bg-gradient-to-br from-[#FDF6E7] to-[#FAF0DA] px-3 py-2.5">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8A611C]">
                            Gold 24K / Tola
                          </p>
                          <p className="mt-1 text-sm font-bold tabular-nums text-[#8A611C] sm:text-base">
                            {formatNrs(rate.gold24K_perTola)}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100/80 px-3 py-2.5">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            Silver / Tola
                          </p>
                          <p className="mt-1 text-sm font-bold tabular-nums text-slate-700 sm:text-base">
                            {formatNrs(rate.silver_perTola)}
                          </p>
                        </div>
                      </div>

                      {rate.remarks?.trim() && (
                        <p className="mt-3 line-clamp-2 rounded-lg border border-[#F1E9DA] bg-[#FDFBF7] px-3 py-2 text-xs leading-relaxed text-stone-600">
                          {rate.remarks.trim()}
                        </p>
                      )}

                      <div className="mt-auto">
                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1E9DA] pt-3 text-[11px] text-stone-500">
                          <span>Updated {formatUpdatedDate(rate)}</span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <AntdButton
                            size="small"
                            icon={<Pencil className="h-3.5 w-3.5" />}
                            onClick={() => openEditModal(rate)}
                            className="!inline-flex !h-8 !items-center !gap-1 !rounded-lg !border-[#E8DEC8] !bg-white !px-2.5 !text-xs !font-semibold !text-[#4A0E0E] hover:!border-[#D99B26] hover:!text-[#8A611C]"
                          >
                            Edit
                          </AntdButton>
                          <AntdButton
                            size="small"
                            icon={
                              rate.status === "published" ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              )
                            }
                            onClick={() => setStatusTarget(rate)}
                            className={
                              rate.status === "published"
                                ? "!inline-flex !h-8 !items-center !gap-1 !rounded-lg !border-amber-200 !bg-amber-50 !px-2.5 !text-xs !font-semibold !text-amber-800 hover:!border-amber-300 hover:!bg-amber-100"
                                : "!inline-flex !h-8 !items-center !gap-1 !rounded-lg !border-emerald-200 !bg-emerald-50 !px-2.5 !text-xs !font-semibold !text-emerald-800 hover:!border-emerald-300 hover:!bg-emerald-100"
                            }
                          >
                            {rate.status === "published"
                              ? "Move to Draft"
                              : "Publish"}
                          </AntdButton>
                          <AntdButton
                            size="small"
                            type="text"
                            danger
                            icon={<Trash2 className="h-3.5 w-3.5" />}
                            onClick={() => setDeleteTarget(rate)}
                            className="!inline-flex !h-8 !items-center !gap-1 !rounded-lg !px-2.5 !text-xs !font-semibold hover:!bg-red-50"
                          >
                            Delete
                          </AntdButton>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {filteredRates.length > RATE_PAGE_SIZE && (
                  <div className="mt-6 flex justify-center border-t border-[#EFE7D6] pt-5">
                    <Pagination
                      current={activePage}
                      pageSize={RATE_PAGE_SIZE}
                      total={filteredRates.length}
                      onChange={setCurrentPage}
                      showSizeChanger={false}
                      size="small"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      {/* Add / Edit Modal */}
      <Modal
        open={showForm}
        title={
          <span className="font-serif text-lg font-bold text-[#3A0A08]">
            {formMode === "add" ? "Add Daily Rate" : "Edit Daily Rate"}
          </span>
        }
        onCancel={() => {
          setShowForm(false);
          setEditingRate(null);
        }}
        footer={null}
        width={740}
        destroyOnHidden
      >
        <form
          onSubmit={handleSubmit((values) => saveMutation.mutate(values))}
          className="mt-4 space-y-5"
        >
          {/* Calendar Section */}
          <div className="rounded-xl border border-[#EFE7D6] bg-[#FAF8F4] p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#8A611C]">
              Date &amp; Calendar Details
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  Rate Date (YYYY-MM-DD)
                </label>
                <Controller
                  name="rateKey"
                  control={control}
                  render={({ field }) => (
                    <AntdInput
                      {...field}
                      type="date"
                      onChange={(event) => {
                        field.onChange(event);
                        handleRateDateChange(event.target.value);
                      }}
                    />
                  )}
                />
                {errors.rateKey && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.rateKey.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  Status
                </label>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <AntdSelect
                      value={field.value}
                      onChange={field.onChange}
                      className="w-full"
                      options={[
                        { label: "Published", value: "published" },
                        { label: "Draft", value: "draft" },
                      ]}
                    />
                  )}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  AD Date Label
                </label>
                <Controller
                  name="adDateLabel"
                  control={control}
                  render={({ field }) => (
                    <AntdInput {...field} placeholder="December 17, 2026" />
                  )}
                />
                {errors.adDateLabel && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.adDateLabel.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  AD Weekday
                </label>
                <Controller
                  name="adWeekday"
                  control={control}
                  render={({ field }) => (
                    <AntdInput {...field} placeholder="Thursday" />
                  )}
                />
                {errors.adWeekday && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.adWeekday.message}
                  </p>
                )}
              </div>

            </div>
          </div>

          {/* Market Rates Section */}
          <div className="rounded-xl border border-[#E5C67E]/60 bg-amber-50/40 p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#8A611C]">
              Gold &amp; Silver Rates (NRs.)
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  Gold 24K / Tola (NRs.)
                </label>
                <Controller
                  name="gold24K_perTola"
                  control={control}
                  render={({ field }) => (
                    <AntdInput {...field} type="number" min={1} />
                  )}
                />
                {errors.gold24K_perTola && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.gold24K_perTola.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  Silver / Tola (NRs.)
                </label>
                <Controller
                  name="silver_perTola"
                  control={control}
                  render={({ field }) => (
                    <AntdInput {...field} type="number" min={1} />
                  )}
                />
                {errors.silver_perTola && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.silver_perTola.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
              Remarks (Optional)
            </label>
            <Controller
              name="remarks"
              control={control}
              render={({ field }) => (
                <AntdInput.TextArea
                  {...field}
                  rows={2}
                  placeholder="Optional internal note..."
                />
              )}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <AntdButton
              onClick={() => {
                setShowForm(false);
                setEditingRate(null);
              }}
            >
              Cancel
            </AntdButton>
            <AntdButton
              type="primary"
              htmlType="submit"
              loading={isSubmitting || saveMutation.isPending}
              className="!border-none !bg-[#4A0E0E] hover:!bg-[#3A0C0C]"
            >
              {formMode === "add" ? "Save Rate" : "Update Rate"}
            </AntdButton>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Rate Entry"
        okText="Delete"
        okButtonProps={{ danger: true, loading: deleteMutation.isPending }}
        onCancel={() => setDeleteTarget(null)}
        onOk={() => {
          if (deleteTarget) {
            deleteMutation.mutate(getRowId(deleteTarget));
          }
        }}
      >
        <p>
          Are you sure you want to delete the rate entry for{" "}
          <strong>{deleteTarget?.adDateLabel}</strong>? This action cannot be
          undone.
        </p>
      </Modal>

      {/* Publish / Unpublish Confirmation Modal */}
      <Modal
        open={Boolean(statusTarget)}
        title="Change Publication Status"
        okText="Confirm"
        okButtonProps={{ loading: statusMutation.isPending }}
        onCancel={() => setStatusTarget(null)}
        onOk={() => {
          if (statusTarget) {
            const nextStatus =
              statusTarget.status === "published" ? "draft" : "published";
            statusMutation.mutate({ id: getRowId(statusTarget), nextStatus });
          }
        }}
      >
        <p>
          Change status for <strong>{statusTarget?.adDateLabel}</strong> to{" "}
          <strong>
            {statusTarget?.status === "published" ? "Draft" : "Published"}
          </strong>
          ?
        </p>
      </Modal>
    </div>
  );
}
