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
  Select as AntdSelect,
  Skeleton,
  Table as AntdTable,
  Tooltip,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  formatDateInput,
  getRateDateLabels,
} from "@/utils/nepali-date";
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
  bsDateLabel: string;
  bsWeekday: string;
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  status: "published" | "draft";
  remarks?: string;
  createdAt: string | Date;
  updatedAt?: string | Date;
}

const rateFormSchema = z.object({
  rateKey: z.string().min(1, "Date is required"),
  adDateLabel: z.string().min(1, "AD date label is required"),
  adWeekday: z.string().min(1, "Weekday is required"),
  bsDateLabel: z.string().min(1, "BS date label is required"),
  bsWeekday: z.string().min(1, "BS weekday is required"),
  gold24K_perTola: z.string().regex(/^\d+$/, "Must be a positive whole number"),
  gold24K_per10Gram: z
    .string()
    .regex(/^\d+$/, "Must be a positive whole number"),
  silver_perTola: z.string().regex(/^\d+$/, "Must be a positive whole number"),
  silver_per10Gram: z
    .string()
    .regex(/^\d+$/, "Must be a positive whole number"),
  status: z.enum(["published", "draft"]),
  remarks: z.string().optional(),
});

type RateFormValues = z.infer<typeof rateFormSchema>;

function getRowId(rate: RateEntry): string {
  return rate.id || rate._id || String(rate.rateKey);
}

function formatNrs(value: number): string {
  return `NRs. ${value.toLocaleString("en-NP")}`;
}

function buildDefaultFormValues(): RateFormValues {
  const today = new Date();
  const labels = getRateDateLabels(today);

  return {
    rateKey: formatDateInput(today),
    adDateLabel: labels?.adDateLabel ?? "",
    adWeekday: labels?.adWeekday ?? "",
    bsDateLabel: labels?.bsDateLabel ?? "",
    bsWeekday: labels?.bsWeekday ?? "",
    gold24K_perTola: "196200",
    gold24K_per10Gram: "168500",
    silver_perTola: "2150",
    silver_per10Gram: "1842",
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
        bsDateLabel: labels?.bsDateLabel || editingRate.bsDateLabel,
        bsWeekday: labels?.bsWeekday || editingRate.bsWeekday,
        gold24K_perTola: String(editingRate.gold24K_perTola),
        gold24K_per10Gram: String(editingRate.gold24K_per10Gram),
        silver_perTola: String(editingRate.silver_perTola),
        silver_per10Gram: String(editingRate.silver_per10Gram),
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
    setValue("bsDateLabel", labels.bsDateLabel, { shouldValidate: true });
    setValue("bsWeekday", labels.bsWeekday, { shouldValidate: true });
  };

  const saveMutation = useMutation({
    mutationFn: async (data: RateFormValues) => {
      const payload = {
        ...data,
        gold24K_perTola: Number(data.gold24K_perTola),
        gold24K_per10Gram: Number(data.gold24K_per10Gram),
        silver_perTola: Number(data.silver_perTola),
        silver_per10Gram: Number(data.silver_per10Gram),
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
      const matchesSearch =
        q === "" ||
        rate.adDateLabel.toLowerCase().includes(q) ||
        rate.bsDateLabel.toLowerCase().includes(q);

      const matchesFilter =
        selectedFilter === "All" ||
        (selectedFilter === "Published" && rate.status === "published") ||
        (selectedFilter === "Draft" && rate.status === "draft");

      return matchesSearch && matchesFilter;
    });
  }, [rates, searchQuery, selectedFilter]);

  const columns: ColumnsType<RateEntry> = [
    {
      title: "Date (AD / BS)",
      key: "date",
      render: (_, record) => (
        <div>
          <p className="font-semibold text-[#3A0A08]">{record.adDateLabel}</p>
          <p className="text-xs text-stone-500">
            {record.bsDateLabel} {record.bsWeekday}
          </p>
        </div>
      ),
    },
    {
      title: "Gold / Tola",
      dataIndex: "gold24K_perTola",
      key: "gold24K_perTola",
      align: "right",
      render: (val: number) => (
        <span className="font-semibold tabular-nums text-[#8A611C]">
          {formatNrs(val)}
        </span>
      ),
    },
    {
      title: "Gold / 10g",
      dataIndex: "gold24K_per10Gram",
      key: "gold24K_per10Gram",
      align: "right",
      render: (val: number) => (
        <span className="tabular-nums text-stone-700">{formatNrs(val)}</span>
      ),
    },
    {
      title: "Silver / Tola",
      dataIndex: "silver_perTola",
      key: "silver_perTola",
      align: "right",
      render: (val: number) => (
        <span className="font-semibold tabular-nums text-slate-700">
          {formatNrs(val)}
        </span>
      ),
    },
    {
      title: "Silver / 10g",
      dataIndex: "silver_per10Gram",
      key: "silver_per10Gram",
      align: "right",
      render: (val: number) => (
        <span className="tabular-nums text-stone-700">{formatNrs(val)}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      align: "center",
      render: (status: "published" | "draft") => (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            status === "published"
              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
              : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              status === "published" ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {status === "published" ? "Published" : "Draft"}
        </span>
      ),
    },
    {
      title: "Updated",
      key: "updatedAt",
      render: (_, record) => {
        const d = new Date(record.updatedAt || record.createdAt);
        return (
          <span className="text-xs text-stone-500">
            {Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-NP")}
          </span>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      align: "right",
      render: (_, record) => (
        <div className="flex items-center justify-end gap-1.5">
          <Tooltip title="Edit rate">
            <AntdButton
              size="small"
              type="text"
              icon={<Pencil className="h-4 w-4 text-[#4A0E0E]" />}
              onClick={() => openEditModal(record)}
              className="hover:!bg-[#F6E6CE]"
            />
          </Tooltip>
          <Tooltip
            title={
              record.status === "published"
                ? "Move to Draft"
                : "Publish to Landing Page"
            }
          >
            <AntdButton
              size="small"
              type="text"
              icon={
                record.status === "published" ? (
                  <EyeOff className="h-4 w-4 text-amber-700" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                )
              }
              onClick={() => setStatusTarget(record)}
              className={
                record.status === "published"
                  ? "hover:!bg-amber-50"
                  : "hover:!bg-emerald-50"
              }
            />
          </Tooltip>
          <Tooltip title="Delete rate">
            <AntdButton
              size="small"
              type="text"
              danger
              icon={<Trash2 className="h-4 w-4" />}
              onClick={() => setDeleteTarget(record)}
              className="hover:!bg-red-50"
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2B1412]">
      {/* Executive Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#3A0A08] via-[#4A0E0E] to-[#631410] text-white shadow-lg">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D99B26]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B87D14] via-[#F2C96B] to-[#B87D14]" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2C96B]/30 bg-white/10 px-3 py-1 text-xs font-medium tracking-wider text-[#F6DF9F] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                RATE LEDGER • D SQUARE JEWELLERS
              </div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-white">
                Daily Rate Management
              </h1>
              <p className="text-sm text-[#F5E6C8]/85">
                Add, edit, publish, or archive daily Gold 24K and Silver market
                rates.
              </p>
            </div>

            <AntdButton
              type="primary"
              size="large"
              icon={<Plus className="h-4 w-4" />}
              onClick={openAddModal}
              className="!h-11 !rounded-xl !border-none !bg-gradient-to-r !from-[#C9932C] !to-[#E5B84B] !px-5 !font-semibold !text-[#2B1412] !shadow-md transition hover:!from-[#D8A136] hover:!to-[#F0C860]"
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

        {/* Table Card */}
        <section className="overflow-hidden rounded-2xl border border-[#E8DEC8] bg-white shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-[#EFE7D6] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1 sm:max-w-sm">
              <AntdInput
                size="large"
                prefix={<Search className="mr-1 h-4 w-4 text-stone-400" />}
                placeholder="Search by AD or BS date..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                allowClear
                className="!rounded-xl"
              />
            </div>

            <div className="flex items-center gap-3">
              <AntdSelect
                size="large"
                value={selectedFilter}
                onChange={(val) =>
                  setSelectedFilter(val as "All" | "Published" | "Draft")
                }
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
                <span className="hidden text-xs text-stone-500 md:inline">
                  Showing {filteredRates.length} of {total}
                </span>
              )}
            </div>
          </div>

          <div className="p-2 sm:p-4">
            {isError && (
              <p className="py-4 text-center text-sm text-red-600">
                Failed to load rates. Please refresh the page.
              </p>
            )}
            {isLoading ? (
              <div className="space-y-3 p-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border border-[#F3ECE0] bg-[#FDFBF7] px-4 py-3"
                  >
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 120 }}
                    />
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 90, marginLeft: "auto" }}
                    />
                    <Skeleton.Input active size="small" style={{ width: 90 }} />
                    <Skeleton.Input active size="small" style={{ width: 90 }} />
                    <Skeleton.Input active size="small" style={{ width: 90 }} />
                    <Skeleton.Button active size="small" style={{ width: 72 }} />
                  </div>
                ))}
              </div>
            ) : (
              <AntdTable
                rowKey={(record) => getRowId(record)}
                dataSource={filteredRates}
                columns={columns}
                scroll={{ x: "max-content" }}
                locale={{ emptyText: "No rate entries found" }}
                pagination={{ pageSize: 10, showSizeChanger: false }}
              />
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

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  BS Date Label
                </label>
                <Controller
                  name="bsDateLabel"
                  control={control}
                  render={({ field }) => (
                    <AntdInput
                      {...field}
                      disabled
                      placeholder="Auto-converted from rate date"
                    />
                  )}
                />
                <p className="mt-1 text-[11px] text-stone-500">
                  Auto-converted from the English rate date.
                </p>
                {errors.bsDateLabel && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.bsDateLabel.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  BS Weekday
                </label>
                <Controller
                  name="bsWeekday"
                  control={control}
                  render={({ field }) => (
                    <AntdInput
                      {...field}
                      disabled
                      placeholder="(बिहिबार)"
                    />
                  )}
                />
                {errors.bsWeekday && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.bsWeekday.message}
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
                  Gold 24K / 10 Grams (NRs.)
                </label>
                <Controller
                  name="gold24K_per10Gram"
                  control={control}
                  render={({ field }) => (
                    <AntdInput {...field} type="number" min={1} />
                  )}
                />
                {errors.gold24K_per10Gram && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.gold24K_per10Gram.message}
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

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A0E0E]">
                  Silver / 10 Grams (NRs.)
                </label>
                <Controller
                  name="silver_per10Gram"
                  control={control}
                  render={({ field }) => (
                    <AntdInput {...field} type="number" min={1} />
                  )}
                />
                {errors.silver_per10Gram && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.silver_per10Gram.message}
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
