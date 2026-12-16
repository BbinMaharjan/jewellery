"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, Form, Input, message } from "antd";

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
  phones: "9851132038 | 9869222022",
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F2]">
        <p className="text-sm text-[#6B7280]">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Card
          title={
            <span className="text-xl font-bold text-[#4A0E0E]">
              Shop Information Settings
            </span>
          }
          className="rounded-xl shadow-sm border border-[#E6DCCB]"
        >
          {isError && (
            <p className="mb-4 text-sm text-red-600">
              Failed to load saved settings. Showing default values.
            </p>
          )}

          <Form
            layout="vertical"
            onFinish={handleSubmit((values) => updateMutation.mutate(values))}
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              <Form.Item
                label="Shop Name"
                validateStatus={errors.shopName ? "error" : undefined}
                help={errors.shopName?.message}
              >
                <Controller
                  name="shopName"
                  control={control}
                  render={({ field }) => <Input {...field} size="large" />}
                />
              </Form.Item>

              <Form.Item
                label="Tagline"
                validateStatus={errors.tagline ? "error" : undefined}
                help={errors.tagline?.message}
              >
                <Controller
                  name="tagline"
                  control={control}
                  render={({ field }) => <Input {...field} size="large" />}
                />
              </Form.Item>

              <Form.Item
                label="Address"
                validateStatus={errors.address ? "error" : undefined}
                help={errors.address?.message}
              >
                <Controller
                  name="address"
                  control={control}
                  render={({ field }) => <Input {...field} size="large" />}
                />
              </Form.Item>

              <Form.Item
                label="Phone Numbers"
                validateStatus={errors.phones ? "error" : undefined}
                help={errors.phones?.message}
              >
                <Controller
                  name="phones"
                  control={control}
                  render={({ field }) => <Input {...field} size="large" />}
                />
              </Form.Item>

              <Form.Item
                label="Email"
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

              <div className="sm:col-span-2 lg:col-span-3">
                <Form.Item
                  label="Update Notice"
                  validateStatus={errors.updateNotice ? "error" : undefined}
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

            <div className="mt-4 flex gap-3">
              <Button
                type="primary"
                htmlType="submit"
                loading={isSubmitting || updateMutation.isPending}
                className="h-10 px-5 rounded-lg font-medium text-white bg-[#4A0E0E] hover:bg-[#3A0C0C] border-none"
              >
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
              <Button
                htmlType="button"
                onClick={() => router.replace("/admin/dashboard")}
                className="h-10 px-5 rounded-lg font-medium text-[#4A0E0E] hover:bg-[#F6E6CE]"
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}
