import { getNepalTodayFromDate, getNepalDateFromString } from "./mongodb";

// Fetch rates from admin API with pagination and filters
export async function fetchRatesHistory(
  params: {
    page?: number;
    limit?: number;
  } = {}
) {
  const { page = 1, limit = 10 } = params;

  let url = `/api/admin/rates?page=${page}&limit=${limit}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // Include cookies for auth
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to fetch rates history");
  }

  return response.json();
}

// Fetch rates from admin API with pagination and filters
export async function fetchRates(
  params: {
    page?: number;
    limit?: number;
    status?: string;
    date?: string;
  } = {}
) {
  const { page = 1, limit = 10, status, date } = params;

  let url = `/api/admin/rates?page=${page}&limit=${limit}`;

  if (status) {
    url += `&status=${status}`;
  }

  if (date) {
    const normDate = getNepalDateFromString(date);
    if (normDate) {
      url += `&date=${normDate.toISOString()}`;
    }
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // Include cookies for auth
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to fetch rates");
  }

  return response.json();
}

// Fetch the latest published rates for public display
export async function fetchRatesToday() {
  const response = await fetch("/api/rates/today", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to fetch today's rates");
  }

  return response.json();
}

// Create a new rate record
export async function createRate(data: {
  date: Date;
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  gold22K_perTola: number;
  gold22K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  status: "draft" | "published";
  remarks?: string;
  createdBy: string;
}) {
  const response = await fetch("/api/admin/rates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create rate");
  }

  return response.json();
}

// Update a rate record
export async function updateRate(
  id: string,
  data: Partial<{
    date: Date;
    gold24K_perTola: number;
    gold24K_per10Gram: number;
    gold22K_perTola: number;
    gold22K_per10Gram: number;
    silver_perTola: number;
    silver_per10Gram: number;
    status: "draft" | "published";
    remarks: string;
  }>
) {
  const response = await fetch(`/api/admin/rates/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update rate");
  }

  return response.json();
}

// Update rate publication status
export async function updateRateStatus(
  id: string,
  status: "draft" | "published"
) {
  const response = await fetch(`/api/admin/rates/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update rate status");
  }

  return response.json();
}

// Delete a rate record
export async function deleteRate(id: string) {
  const response = await fetch(`/api/admin/rates/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to delete rate");
  }

  return response.json();
}

// Get shop settings
export async function fetchShopSettings() {
  const response = await fetch("/api/settings", {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to fetch shop settings");
  }

  return response.json();
}

// Update shop settings
export async function updateShopSettings(data: {
  shopName: string;
  address: string;
  phone: string;
  email?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  googleMapsUrl?: string;
  aboutDescription?: string;
}) {
  const response = await fetch("/api/admin/settings", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update shop settings");
  }

  return response.json();
}