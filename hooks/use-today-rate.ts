"use client";

import { useQuery } from "@tanstack/react-query";

export async function fetchTodayRate() {
  const res = await fetch("/api/rates/today", {
    method: "GET",
    // credentials: "include" - removed since endpoint is public
  });

  if (!res.ok) {
    throw new Error("Failed to fetch today's rates");
  }

  const { data } = await res.json();
  return data;
}

export function useTodayRate() {
  return useQuery({
    queryKey: ["rates", "today"],
    queryFn: fetchTodayRate,
    refetchInterval: 60_000,
    select: (data: any) => {
      if (!data?.data) {
        return {
          goldRates: null,
          silverRates: null,
          raw: data,
        };
      }

      return {
        goldRates: {
          gold: {
            gold24K: {
              perTola: data.data.gold24K_perTola,
              per10Gram: data.data.gold24K_per10Gram,
            },
            gold22K: {
              perTola: data.data.gold22K_perTola,
              per10Gram: data.data.gold22K_per10Gram,
            },
          },
        },
        silverRates: {
          silver: {
            perTola: data.data.silver_perTola,
            per10Gram: data.data.silver_per10Gram,
          },
        },
        raw: data,
      };
    },
  });
}