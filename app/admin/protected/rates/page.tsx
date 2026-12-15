"use client";

import { useState, useEffect } from "react";
import { Card, Table, Button, inputNumber, notification } from "antd";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface RateRecord {
  _id: string;
  date: Date | string;
  gold: {
    gold24K: {
      perTola: number;
      per10Gram: number;
    };
    gold22K: {
      perTola: number;
      per10Gram: number;
    };
  };
  silver: {
    perTola: number;
    per10Gram: number;
  };
  status: "draft" | "published";
  remarks?: string;
}

interface AdminRatesState {
  rates: RateRecord[];
  loading: boolean;
  searchDate: string;
  statusFilter: string;
}

export default function AdminRates() {
  const [state, setState] = useState<AdminRatesState>({
    rates: [],
    loading: true,
    searchDate: "",
    statusFilter: "",
  });
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    async function fetchRates() {
      try {
        let url = "/api/admin/rates?page=1&limit=10";
        if (state.searchDate) {
          url += `&date=${state.searchDate}`;
        }
        if (state.statusFilter) {
          url += `&status=${state.statusFilter}`;
        }

        const response = await fetch(url, {
          method: "GET",
          credentials: "include",
        });
        const data = await response.json();
        setState(prev => ({
          ...prev,
          rates: data.data || [],
          loading: false,
        }));
      } catch (error: any) {
        console.error("Error fetching rates:", error);
        setState(prev => ({ ...prev, loading: false }));
      }
    }

    fetchRates();
  }, [state.searchDate, state.statusFilter]);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/rates/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const result = await response.json();
      if (result.success) {
        notification.success({
          message: "Success",
          description: "Rate record deleted",
        });
        fetchRates();
      } else {
        notification.error({
          message: "Error",
          description: result.message,
        });
      }
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error.message,
      });
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const response = await fetch(`/api/admin/rates/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      const result = await response.json();
      if (result.success) {
        notification.success({
          message: "Success",
          description: `Rate ${status === "published" ? "published" : "unpublished"}`,
        });
        fetchRates();
      } else {
        notification.error({
          message: "Error",
          description: result.message,
        });
      }
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error.message,
      });
    }
  };

  const handleAddRate = () => {
    router.push("/admin/rates/new");
  };

  if (status === "unauthenticated" || !session?.user?.id) {
    return null;
  }

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "24px" }}>Rate Management</h2>

      {/* Search and Filters */}
      <Card bordered={true} style={{ marginBottom: "24px", padding: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>Search by Date</label>
            <input
              type="date"
              value={state.searchDate}
              onChange={(e) =>
                setState(prev => ({ ...prev, searchDate: e.target.value }))
              }
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>Status Filter</label>
            <select
              value={state.statusFilter}
              onChange={(e) =>
                setState(prev => ({ ...prev, statusFilter: e.target.value }))
              }
              style={{ width: "100%", padding: "8px" }}
            >
              <option value="">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div>
            <Button
              type="primary"
              onClick={handleAddRate}
              style={{ width: "100px" }}
            >
              Add Rate
            </Button>
          </div>
        </div>
      </Card>

      {/* Rate Table */}
      <Card bordered={true}>
        <h3 style={{ marginBottom: "16px", fontSize: "18px", fontWeight: "bold", color: "#18181b" }}>Rate Records</h3>
        {state.loading ? (
          <p>Loading...</p>
        : state.rates.length === 0 ? (
          <p>No rate records found</p>
        : (
          <Table
            dataSource={state.rates}
            columns={[
              {
                title: "Date",
                dataIndex: "date",
                key: "date",
                sorter: (a: any, b: any) => String(a.date).localeCompare(String(b.date)),
              },
              {
                title: "24K Gold/Tola",
                dataIndex: "gold24KPerTola",
                key: "gold24KPerTola",
                align: "right",
              },
              {
                title: "22K Gold/Tola",
                dataIndex: "gold22KPerTola",
                key: "gold22KPerTola",
                align: "right",
              },
              {
                title: "Silver/Tola",
                dataIndex: "silverPerTola",
                key: "silverPerTola",
                align: "right",
              },
              {
                title: "Status",
                dataIndex: "status",
                key: "status",
              },
              {
                title: "Actions",
                key: "actions",
                render: (text: any, record: RateRecord) => (
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Button
                      size="small"
                      style={{ width: "80px" }}
                      onClick={() => router.push("/admin/rates/new")}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      style={{ width: "80px" }}
                      onClick={() => handleDelete(record._id)}
                      danger
                    >
                      Delete
                    </Button>
                    <Button
                      size="small"
                      style={{ width: "80px" }}
                      onClick={() => handleStatusChange(record._id, record.status === "published" ? "draft" : "published")}
                    >
                      {record.status === "published" ? "Unpublish" : "Publish"}
                    </Button>
                  </div>
                ),
              },
            ]}
            pagination={{ pageSize: 10 }}
          />
        ))}
      </Card>
    </div>
  );
}