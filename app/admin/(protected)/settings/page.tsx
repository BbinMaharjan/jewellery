"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Form, Input, Skeleton, message } from "antd";
import {
  ArrowLeft,
  BellRing,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Save,
  Sparkles,
} from "lucide-react";

interface ShopSettings {
  shopName: string;
  tagline: string;
  updateNotice: string;
  address: string;
  phones: string;
  email: string;
}

const settingsSchema = z.object({
  shopName: z.string().min(1, "Shop name is required"),
  tagline: z.string().min(1, "Tagline is required"),
  updateNotice: z.string().min(1, "Update notice is required"),
  address: z.string().min(1, "Address is required"),
  phones: z.string().min(1, "Phone numbers are required"),
  email: z.string().email("Enter a valid email").or(z.literal("")),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

const DEFAULT_SETTINGS: SettingsFormValues = {
  shopName: "D Square Jewellers",
  tagline: "GOLD | SILVER | DIAMONDS",
  updateNotice:
    "Rates update once every morning based on daily market openings.",
  address: "Kirtipur, Kathmandu",
  phones: "9851132038 | 9851044342",
  email: "dsquarejewellers2075@gmail.com",
};

export default function SettingsPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: settingsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["shop-settings"],
    queryFn: async () => {
      const res = await fetch("/api/admin/settings", {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch settings");
      return res.json();
    },
    refetchInterval: 60_000,
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: DEFAULT_SETTINGS,
  });

  const watchedValues = useWatch({ control });

  useEffect(() => {
    if (settingsData?.data) {
      reset({
        shopName: settingsData.data.shopName ?? DEFAULT_SETTINGS.shopName,
        tagline: settingsData.data.tagline ?? DEFAULT_SETTINGS.tagline,
        updateNotice:
          settingsData.data.updateNotice ?? DEFAULT_SETTINGS.updateNotice,
        address: settingsData.data.address ?? DEFAULT_SETTINGS.address,
        phones: settingsData.data.phones ?? DEFAULT_SETTINGS.phones,
        email: settingsData.data.email ?? DEFAULT_SETTINGS.email,
      });
    }
  }, [settingsData, reset]);

  const updateMutation = useMutation({
    mutationFn: async (data: SettingsFormValues) => {
      const payload: ShopSettings = {
        ...data,
        email: data.email ?? "",
      };

      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      const result = await res.json();

      if (!res.ok || result?.success === false) {
        throw new Error(
          result?.error || result?.message || "Failed to update settings",
        );
      }

      return result;
    },
    onSuccess: () => {
      message.success("Settings updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["shop-settings"] });
      router.refresh();
    },
    onError: (err: Error) => {
      message.error(err.message || "Failed to update settings");
    },
  });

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
                SHOWROOM IDENTITY • D SQUARE JEWELLERS
              </div>
              <h1 className="font-serif text-xl font-bold tracking-tight text-white sm:text-2xl">
                Shop Information Settings
              </h1>
              <p className="text-xs text-[#F5E6C8]/80 sm:text-[13px]">
                Manage branding, daily market notice text, and showroom contact
                details.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Dashboard
              </Link>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C9932C] to-[#E5B84B] px-3.5 py-2 text-xs font-semibold text-[#2B1412] shadow-sm transition hover:from-[#D8A136] hover:to-[#F0C860]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Live Site
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 rounded-2xl border border-[#E8DEC8] bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
              <div className="space-y-4 rounded-xl border border-[#EFE7D6] bg-[#FAF8F4] p-5">
                <Skeleton.Input active size="small" style={{ width: 160 }} />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={index}
                      className={
                        index === 2 ? "space-y-2 sm:col-span-2" : "space-y-2"
                      }
                    >
                      <Skeleton.Input
                        active
                        size="small"
                        style={{ width: 100 }}
                      />
                      <Skeleton.Input
                        active
                        size="large"
                        style={{ width: "100%" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-[#E5C67E]/60 bg-amber-50/40 p-5">
                <Skeleton.Input active size="small" style={{ width: 180 }} />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={index}
                      className={
                        index === 2 ? "space-y-2 sm:col-span-2" : "space-y-2"
                      }
                    >
                      <Skeleton.Input
                        active
                        size="small"
                        style={{ width: 90 }}
                      />
                      <Skeleton.Input
                        active
                        size="large"
                        style={{ width: "100%" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Skeleton.Button active size="large" style={{ width: 88 }} />
                <Skeleton.Button active size="large" style={{ width: 138 }} />
              </div>
            </div>

            <aside>
              <div className="space-y-4 rounded-2xl border border-[#E5C67E] bg-white p-5 shadow-sm">
                <Skeleton.Input active size="small" style={{ width: 140 }} />
                <Skeleton.Input
                  active
                  size="large"
                  style={{ width: 220, maxWidth: "100%" }}
                />
                <Skeleton active paragraph={{ rows: 5 }} />
              </div>
            </aside>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Settings Form */}
            <div className="rounded-2xl border border-[#E8DEC8] bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
              {isError && (
                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  Failed to load saved settings. Displaying default showroom
                  values.
                </div>
              )}

              <Form
                layout="vertical"
                onFinish={handleSubmit((values) =>
                  updateMutation.mutate(values),
                )}
                className="space-y-6"
              >
                {/* Brand & Notice Section */}
                <div className="rounded-xl border border-[#EFE7D6] bg-[#FAF8F4] p-5">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#8A611C]">
                    Brand &amp; Market Notice
                  </p>
                  <div className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                    <Form.Item
                      label={
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#4A0E0E]">
                          <Building2 className="h-4 w-4 text-[#8A611C]" />
                          Shop Name
                        </span>
                      }
                      validateStatus={errors.shopName ? "error" : undefined}
                      help={errors.shopName?.message}
                    >
                      <Controller
                        name="shopName"
                        control={control}
                        render={({ field }) => (
                          <Input {...field} size="large" />
                        )}
                      />
                    </Form.Item>

                    <Form.Item
                      label={
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#4A0E0E]">
                          <Sparkles className="h-4 w-4 text-[#8A611C]" />
                          Tagline
                        </span>
                      }
                      validateStatus={errors.tagline ? "error" : undefined}
                      help={errors.tagline?.message}
                    >
                      <Controller
                        name="tagline"
                        control={control}
                        render={({ field }) => (
                          <Input {...field} size="large" />
                        )}
                      />
                    </Form.Item>

                    <div className="sm:col-span-2">
                      <Form.Item
                        label={
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#4A0E0E]">
                            <BellRing className="h-4 w-4 text-[#8A611C]" />
                            Update Notice
                          </span>
                        }
                        validateStatus={
                          errors.updateNotice ? "error" : undefined
                        }
                        help={errors.updateNotice?.message}
                      >
                        <Controller
                          name="updateNotice"
                          control={control}
                          render={({ field }) => (
                            <Input.TextArea {...field} rows={2} />
                          )}
                        />
                      </Form.Item>
                    </div>
                  </div>
                </div>

                {/* Showroom Contact Section */}
                <div className="rounded-xl border border-[#E5C67E]/60 bg-amber-50/40 p-5">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#8A611C]">
                    Showroom Contact Details
                  </p>
                  <div className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                    <Form.Item
                      label={
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#4A0E0E]">
                          <MapPin className="h-4 w-4 text-[#8A611C]" />
                          Address
                        </span>
                      }
                      validateStatus={errors.address ? "error" : undefined}
                      help={errors.address?.message}
                    >
                      <Controller
                        name="address"
                        control={control}
                        render={({ field }) => (
                          <Input {...field} size="large" />
                        )}
                      />
                    </Form.Item>

                    <Form.Item
                      label={
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#4A0E0E]">
                          <Phone className="h-4 w-4 text-[#8A611C]" />
                          Phone Numbers
                        </span>
                      }
                      validateStatus={errors.phones ? "error" : undefined}
                      help={errors.phones?.message}
                    >
                      <Controller
                        name="phones"
                        control={control}
                        render={({ field }) => (
                          <Input {...field} size="large" />
                        )}
                      />
                    </Form.Item>

                    <div className="sm:col-span-2">
                      <Form.Item
                        label={
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#4A0E0E]">
                            <Mail className="h-4 w-4 text-[#8A611C]" />
                            Email
                          </span>
                        }
                        validateStatus={errors.email ? "error" : undefined}
                        help={errors.email?.message}
                      >
                        <Controller
                          name="email"
                          control={control}
                          render={({ field }) => (
                            <Input {...field} type="email" size="large" />
                          )}
                        />
                      </Form.Item>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <Button
                    size="large"
                    htmlType="button"
                    onClick={() => router.replace("/admin/dashboard")}
                    className="!rounded-xl !px-5 font-medium text-[#4A0E0E] hover:!bg-[#F6E6CE]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="primary"
                    size="large"
                    htmlType="submit"
                    icon={<Save className="h-4 w-4" />}
                    loading={isSubmitting || updateMutation.isPending}
                    className="!rounded-xl !border-none !bg-gradient-to-r !from-[#4A0E0E] !to-[#631410] !px-6 font-semibold text-white shadow-sm hover:!from-[#3A0A08] hover:!to-[#4A0E0E]"
                  >
                    {updateMutation.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </Form>
            </div>

            {/* Live Landing Page Preview Card */}
            <aside className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#E5C67E] bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#3A0A08] to-[#4A0E0E] px-5 py-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F2C96B]">
                    Live Footer Preview
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-bold">
                    {watchedValues.shopName || DEFAULT_SETTINGS.shopName}
                  </h2>
                  <p className="mt-0.5 text-xs tracking-widest text-[#F5E6C8]/90">
                    {watchedValues.tagline || DEFAULT_SETTINGS.tagline}
                  </p>
                </div>

                <div className="space-y-4 p-5 text-sm">
                  <div className="rounded-xl bg-[#FAF8F4] p-3.5 text-xs text-stone-700 border border-[#EFE7D6]">
                    <p className="mb-1 font-semibold text-[#4A0E0E]">
                      Daily Rate Notice
                    </p>
                    <p>
                      {watchedValues.updateNotice ||
                        DEFAULT_SETTINGS.updateNotice}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-xs text-stone-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A611C]" />
                      <span>
                        {watchedValues.address || DEFAULT_SETTINGS.address}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8A611C]" />
                      <span>
                        {watchedValues.phones || DEFAULT_SETTINGS.phones}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8A611C]" />
                      <span className="break-all">
                        {watchedValues.email || "No email set"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
