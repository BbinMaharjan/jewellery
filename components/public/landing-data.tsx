"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface TodayRate {
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  adDateLabel: string;
  adWeekday: string;
  bsDateLabel: string;
  bsWeekday: string;
  rateKey?: string;
  status?: string;
}

export interface ShopSettingsData {
  shopName: string;
  tagline: string;
  updateNotice: string;
  address: string;
  phones: string;
  email: string;
}

export const DEFAULT_TODAY_RATE: TodayRate = {
  gold24K_perTola: 196200,
  gold24K_per10Gram: 168500,
  silver_perTola: 2150,
  silver_per10Gram: 1842,
  adDateLabel: "",
  adWeekday: "",
  bsDateLabel: "",
  bsWeekday: "",
};

export const DEFAULT_SHOP_SETTINGS: ShopSettingsData = {
  shopName: "D Square Jewellers",
  tagline: "GOLD | SILVER | DIAMONDS",
  updateNotice:
    "Rates update once every morning based on daily market openings.",
  address: "Kirtipur, Kathmandu",
  phones: "9851132038 | 9869222022",
  email: "dsquarejewellers2075@gmail.com",
};

interface LandingDataContextValue {
  rate: TodayRate;
  settings: ShopSettingsData;
  isRateLoading: boolean;
  isSettingsLoading: boolean;
}

const LandingDataContext = createContext<LandingDataContextValue>({
  rate: DEFAULT_TODAY_RATE,
  settings: DEFAULT_SHOP_SETTINGS,
  isRateLoading: false,
  isSettingsLoading: false,
});

function asPositiveNumber(value: unknown, fallback: number): number {
  const parsed = typeof value === "string" ? Number(value) : value;
  return typeof parsed === "number" && Number.isFinite(parsed) && parsed > 0
    ? parsed
    : fallback;
}

function asNonEmptyString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

/**
 * Loads the public landing page data (today's published rate and shop
 * settings) from the public API routes. Renders the existing hardcoded
 * defaults until the data arrives and keeps polling so admin updates show
 * up without a hard reload.
 */
export function LandingDataProvider({ children }: { children: ReactNode }) {
  const [rate, setRate] = useState<TodayRate>(DEFAULT_TODAY_RATE);
  const [settings, setSettings] =
    useState<ShopSettingsData>(DEFAULT_SHOP_SETTINGS);
  // Start as false so the static prerendered HTML shows the default content.
  // Loading is switched on after mount while the first API request is in
  // flight, then switched off once it resolves (successfully or not).
  const [isRateLoading, setIsRateLoading] = useState(false);
  const [isSettingsLoading, setIsSettingsLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadRate = async () => {
      try {
        const res = await fetch("/api/rates/today", { cache: "no-store" });
        if (!res.ok) return;
        const payload = await res.json();
        const data = payload?.data;
        if (cancelled || !data || typeof data !== "object") return;

        setRate({
          gold24K_perTola: asPositiveNumber(
            data.gold24K_perTola,
            DEFAULT_TODAY_RATE.gold24K_perTola,
          ),
          gold24K_per10Gram: asPositiveNumber(
            data.gold24K_per10Gram,
            DEFAULT_TODAY_RATE.gold24K_per10Gram,
          ),
          silver_perTola: asPositiveNumber(
            data.silver_perTola,
            DEFAULT_TODAY_RATE.silver_perTola,
          ),
          silver_per10Gram: asPositiveNumber(
            data.silver_per10Gram,
            DEFAULT_TODAY_RATE.silver_per10Gram,
          ),
          adDateLabel: asNonEmptyString(data.adDateLabel, ""),
          adWeekday: asNonEmptyString(data.adWeekday, ""),
          bsDateLabel: asNonEmptyString(data.bsDateLabel, ""),
          bsWeekday: asNonEmptyString(data.bsWeekday, ""),
          rateKey:
            typeof data.rateKey === "string" ? data.rateKey : undefined,
          status: typeof data.status === "string" ? data.status : undefined,
        });
      } catch {
        // Keep the last known / fallback values when the API is unreachable.
      } finally {
        if (!cancelled) setIsRateLoading(false);
      }
    };

    const loadSettings = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (!res.ok) return;
        const payload = await res.json();
        const data = payload?.data;
        if (cancelled || !data || typeof data !== "object") return;

        setSettings({
          shopName: asNonEmptyString(
            data.shopName,
            DEFAULT_SHOP_SETTINGS.shopName,
          ),
          tagline: asNonEmptyString(
            data.tagline,
            DEFAULT_SHOP_SETTINGS.tagline,
          ),
          updateNotice: asNonEmptyString(
            data.updateNotice,
            DEFAULT_SHOP_SETTINGS.updateNotice,
          ),
          address: asNonEmptyString(
            data.address,
            DEFAULT_SHOP_SETTINGS.address,
          ),
          phones: asNonEmptyString(data.phones, DEFAULT_SHOP_SETTINGS.phones),
          email: asNonEmptyString(data.email, DEFAULT_SHOP_SETTINGS.email),
        });
      } catch {
        // Keep the last known / fallback values when the API is unreachable.
      } finally {
        if (!cancelled) setIsSettingsLoading(false);
      }
    };

    // Enable skeletons only after mount so the prerendered HTML keeps the
    // fallback content for SEO/no-JS users.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsRateLoading(true);
    setIsSettingsLoading(true);
    void loadRate();
    void loadSettings();

    const interval = setInterval(() => {
      void loadRate();
      void loadSettings();
    }, 60_000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const value = useMemo(
    () => ({ rate, settings, isRateLoading, isSettingsLoading }),
    [rate, settings, isRateLoading, isSettingsLoading],
  );

  return (
    <LandingDataContext.Provider value={value}>
      {children}
    </LandingDataContext.Provider>
  );
}

export function useLandingData(): LandingDataContextValue {
  return useContext(LandingDataContext);
}
