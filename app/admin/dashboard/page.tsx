"use client";

import { useState, useEffect } from "react";
import { Card, Table, Menu, Button, notification } from "antd";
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
  createdBy?: {
    name: string;
    email: string;
  };
  updatedBy?: {
    name: string;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

interface DashboardState {
  rates: RateRecord[];
  loading: boolean;
  formVisible: boolean;
  formData: {
    date: string;
    gold24K_perTola: string;
    gold24K_per10Gram: string;
    gold22K_perTola: string;
    gold22K_per10Gram: string;
    silver_perTola: string;
    silver_per10Gram: string;
    status: "draft" | "published";
  };
  editingId: string | null;
}

export default function AdminDashboard() {
  const [state, setState] = useState<DashboardState>({
    rates: [],
    loading: true,
    formVisible: false,
    formData: {
      date: "",
      gold24K_perTola: "",
      gold24K_per10Gram: "",
      gold22K_perTola: "",
      gold22K_per10Gram: "",
      silver_perTola: "",
      silver_per10Gram: "",
      status: "draft",
    },
    editingId: null,
  });
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    async function fetchDashboardRates() {
      try {
        const response = await fetch("/api/admin/rates?page=1&limit=10", {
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

    fetchDashboardRates();
  }, []);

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
        fetchDashboardRates();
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
        fetchDashboardRates();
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
    setState(prev => ({
      ...prev,
      formVisible: true,
      formData: {
        date: "",
        gold24K_perTola: "",
        gold24K_per10Gram: "",
        gold22K_perTola: "",
        gold22K_per10Gram: "",
        silver_perTola: "",
        silver_per10Gram: "",
        status: "draft",
      },
      editingId: null,
    }));
  };

  const handleEdit = (id: string, record: RateRecord) => {
    setState(prev => ({
      ...prev,
      formVisible: true,
      formData: {
        date: record.date ? new Date(record.date).toISOString().split("T")[0] : "",
        gold24K_perTola: record.gold?.gold24K?.perTola.toString() || "",
        gold24K_per10Gram: record.gold?.gold24K?.per10Gram.toString() || "",
        gold22K_perTola: record.gold?.gold22K?.perTola.toString() || "",
        gold22K_per10Gram: record.gold?.gold22K?.per10Gram.toString() || "",
        silver_perTola: record.silver?.perTola.toString() || "",
        silver_per10Gram: record.silver?.per10Gram.toString() || "",
        status: record.status,
      },
      editingId: id,
    }));
  };

  const handleSave = async () => {
    try {
      const { editingId, formData: data } = state;
      let method: "POST" | "PUT" = "POST";
      let url = "/api/admin/rates";

      if (editingId) {
        method = "PUT";
        url = `/api/admin/rates/${editingId}`;
      }

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (result.success) {
        notification.success({
          message: "Success",
          description: editingId ? "Rate updated" : "Rate created",
        });
        setState(prev => ({
          ...prev,
          formVisible: false,
        }));
        fetchDashboardRates();
        router.refresh();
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

  if (status === "unauthenticated" || !session?.user?.id) {
    return null;
  }

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "24px" }}>Admin Dashboard</h2>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" }}>
        {state.loading ? (
          <Card style={{ height: "100px", background: "#f0f0f0" }} />
        : null}
          : state.rates.length > 0 ? (
            <>
              <Card>
                <h4>Today's 24K Gold/Tola</h4>
                <p>{state.rates[0]?.gold?.gold24K?.perTola || "N/A"}</p>
              </Card>
              <Card>
                <h4>Today's 22K Gold/Tola</h4>
                <p>{state.rates[0]?.gold?.gold22K?.perTola || "N/A"}</p>
              </Card>
              <Card>
                <h4>Today's Silver/Tola</h4>
                <p>{state.rates[0]?.silver?.perTola || "N/A"}</p>
              </Card>
              <Card>
                <h4>Total Records</h4>
                <p>{state.rates.length}</p>
              </Card>
            </>
          : null)}
      </div>

      {/* Rate Table */}
      <Card bordered={true} style={{ marginBottom: "24px" }}>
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
                      onClick={() => handleEdit(record._id, record)}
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

      {/* Add/Edit Rate Form */}
      {state.formVisible && (
        <Card bordered={true} style={{ padding: "24px", marginBottom: "24px" }}>
          <h3 style={{ marginBottom: "16px", fontSize: "18px", fontWeight: "bold", color: "#18181b" }}>
            {state.editingId ? "Edit Rate" : "Add New Rate"}
          </h3>
          <form>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Rate Date</label>
              <input
                type="date"
                value={state.formData.date}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, date: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>24K Gold per Tola</label>
              <input
                type="number"
                value={state.formData.gold24K_perTola}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, gold24K_perTola: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>24K Gold per 10 Gram</label>
              <input
                type="number"
                value={state.formData.gold24K_per10Gram}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, gold24K_per10Gram: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>22K Gold per Tola</label>
              <input
                type="number"
                value={state.formData.gold22K_perTola}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, gold22K_perTola: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>22K Gold per 10 Gram</label>
              <input
                type="number"
                value={state.formData.gold22K_per10Gram}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, gold22K_per10Gram: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Silver per Tola</label>
              <input
                type="number"
                value={state.formData.silver_perTola}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, silver_perTola: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Silver per 10 Gram</label>
              <input
                type="number"
                value={state.formData.silver_per10Gram}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, silver_per10Gram: e.target.value },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Status</label>
              <select
                value={state.formData.status}
                onChange={(e) =>
                  setState(prev => ({
                    ...prev,
                    formData: { ...prev.formData, status: e.target.value as "draft" | "published" },
                  }))
                }
                style={{ width: "100%", padding: "8px" }}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
              <button
                type="button"
                onClick={() =>
                  setState(prev => ({ ...prev, formVisible: false }))
                }
                style={{ padding: "8px 16px" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                style={{ padding: "8px 16px", background: "#1890ff", color: "#fff" }}
              >
                {state.editingId ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}