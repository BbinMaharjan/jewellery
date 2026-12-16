"use client";

import { useEffect, useState } from "react";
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
  Table as AntdTable,
  message,
} from "antd";
import { Plus, Search } from "lucide-react";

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

export default function RatesPage() {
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

  const rates: RateEntry[] = Array.isArray(ratesData?.data)
    ? ratesData.data
    : [];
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

  const defaultFormValues: RateFormValues = {
    rateKey: new Date().toISOString().split("T")[0],
    adDateLabel: "December 16, 2026",
    adWeekday: "Wednesday",
    bsDateLabel: "३१ मंसिर २०८३",
    bsWeekday: "(बुधबार)",
    gold24K_perTola: "196200",
    gold24K_per10Gram: "168500",
    silver_perTola: "2150",
    silver_per10Gram: "1842",
    status: "published",
    remarks: "",
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RateFormValues>({
    resolver: zodResolver(rateFormSchema),
    defaultValues: defaultFormValues,
  });

  useEffect(() => {
    if (!showForm) return;
    if (formMode === "edit" && editingRate) {
      const normalizedDate =
        typeof editingRate.rateKey === "string"
          ? editingRate.rateKey.slice(0, 10)
          : new Date(editingRate.rateKey).toISOString().slice(0, 10);

      reset({
        rateKey: normalizedDate,
        adDateLabel: editingRate.adDateLabel,
        adWeekday: editingRate.adWeekday,
        bsDateLabel: editingRate.bsDateLabel,
        bsWeekday: editingRate.bsWeekday,
        gold24K_perTola: String(editingRate.gold24K_perTola),
        gold24K_per10Gram: String(editingRate.gold24K_per10Gram),
        silver_perTola: String(editingRate.silver_perTola),
        silver_per10Gram: String(editingRate.silver_per10Gram),
        status: editingRate.status,
        remarks: editingRate.remarks ?? "",
      });
    } else {
      reset(defaultFormValues);
    }
  }, [showForm, formMode, editingRate, reset]);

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

  const filteredRates = rates.filter((rate) => {
    const q = searchQuery.trim().toLowerCase();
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

  const columns = [
    {
      title: "AD Date",
      dataIndex: "adDateLabel",
      key: "adDateLabel",
    },
    {
      title: "BS Date",
      dataIndex: "bsDateLabel",
      key: "bsDateLabel",
    },
    {
      title: "Gold / Tola",
      dataIndex: "gold24K_perTola",
      key: "gold24K_perTola",
      render: (val: number) => formatNrs(val),
    },
    {
      title: "Gold / 10g",
      dataIndex: "gold24K_per10Gram",
      key: "gold24K_per10Gram",
      render: (val: number) => formatNrs(val),
    },
    {
      title: "Silver / Tola",
      dataIndex: "silver_perTola",
      key: "silver_perTola",
      render: (val: number) => formatNrs(val),
    },
    {
      title: "Silver / 10g",
      dataIndex: "silver_per10Gram",
      key: "silver_per10Gram",
      render: (val: number) => formatNrs(val),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: "published" | "draft") => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${
            status === "published"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {status === "published" ? "Published" : "Draft"}
        </span>
      ),
    },
    {
      title: "Last Updated",
      key: "updatedAt",
      render: (_: unknown, record: RateEntry) => {
        const d = new Date(record.updatedAt || record.createdAt);
        return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-NP");
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: RateEntry) => {
        const rowId = getRowId(record);
        return (
          <div className="flex items-center gap-2">
            <AntdButton
              size="small"
              type="primary"
              onClick={() => openEditModal(record)}
            >
              Edit
            </AntdButton>
            <AntdButton size="small" onClick={() => setStatusTarget(record)}>
              {record.status === "published" ? "Unpublish" : "Publish"}
            </AntdButton>
            <AntdButton
              size="small"
              danger
              onClick={() => setDeleteTarget(record)}
            >
              Delete
            </AntdButton>
            <span className="sr-only">{rowId}</span>
          </div>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Header & Add Action */}
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-[#4A0E0E]">
              Daily Rate Management
            </h1>
            <p className="text-sm text-[#6B7280]">
              Add, edit, publish, or manage Gold 24K and Silver rates for D
              Square Jewellers.
            </p>
          </div>
          <AntdButton
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={openAddModal}
            className="bg-[#4A0E0E] hover:bg-[#3A0C0C]"
          >
            Add Daily Rate
          </AntdButton>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <AntdInput
              prefix={<Search className="w-4 h-4 text-gray-400 mr-1" />}
              placeholder="Search by AD date or BS date..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              allowClear
            />
          </div>
          <AntdSelect
            value={selectedFilter}
            onChange={(val) =>
              setSelectedFilter(val as "All" | "Published" | "Draft")
            }
            className="w-full sm:w-44"
            options={[
              { label: "All Statuses", value: "All" },
              { label: "Published", value: "Published" },
              { label: "Draft", value: "Draft" },
            ]}
          />
        </div>

        {/* Rates Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden p-4">
          {isError && (
            <p className="text-red-600 text-sm py-4">Failed to load rates.</p>
          )}
          {isLoading ? (
            <p className="text-sm text-[#6B7280] py-8 text-center">
              Loading rates...
            </p>
          ) : (
            <AntdTable
              rowKey={(record) => getRowId(record)}
              dataSource={filteredRates}
              columns={columns}
              scroll={{ x: "max-content" }}
              locale={{ emptyText: "No rate entries found" }}
              pagination={{ pageSize: 10 }}
            />
          )}

          {total > 0 && (
            <p className="mt-3 text-xs text-[#6B7280]">
              Showing {filteredRates.length} of {total} total entries
            </p>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={showForm}
        title={formMode === "add" ? "Add Daily Rate" : "Edit Daily Rate"}
        onCancel={() => {
          setShowForm(false);
          setEditingRate(null);
        }}
        footer={null}
        width={720}
        destroyOnClose
      >
        <form
          onSubmit={handleSubmit((values) => saveMutation.mutate(values))}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-4"
        >
          <div>
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
              Rate Date (YYYY-MM-DD)
            </label>
            <Controller
              name="rateKey"
              control={control}
              render={({ field }) => <AntdInput {...field} type="date" />}
            />
            {errors.rateKey && (
              <p className="mt-1 text-xs text-red-600">
                {errors.rateKey.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
              AD Date Label
            </label>
            <Controller
              name="adDateLabel"
              control={control}
              render={({ field }) => (
                <AntdInput {...field} placeholder="December 16, 2026" />
              )}
            />
            {errors.adDateLabel && (
              <p className="mt-1 text-xs text-red-600">
                {errors.adDateLabel.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
              AD Weekday
            </label>
            <Controller
              name="adWeekday"
              control={control}
              render={({ field }) => (
                <AntdInput {...field} placeholder="Wednesday" />
              )}
            />
            {errors.adWeekday && (
              <p className="mt-1 text-xs text-red-600">
                {errors.adWeekday.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
              BS Date Label
            </label>
            <Controller
              name="bsDateLabel"
              control={control}
              render={({ field }) => (
                <AntdInput {...field} placeholder="३१ मंसिर २०८३" />
              )}
            />
            {errors.bsDateLabel && (
              <p className="mt-1 text-xs text-red-600">
                {errors.bsDateLabel.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
              BS Weekday
            </label>
            <Controller
              name="bsWeekday"
              control={control}
              render={({ field }) => (
                <AntdInput {...field} placeholder="(बुधबार)" />
              )}
            />
            {errors.bsWeekday && (
              <p className="mt-1 text-xs text-red-600">
                {errors.bsWeekday.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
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
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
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
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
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
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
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
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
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

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-[#4A0E0E] mb-1">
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

          <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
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
              className="bg-[#4A0E0E] hover:bg-[#3A0C0C]"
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
