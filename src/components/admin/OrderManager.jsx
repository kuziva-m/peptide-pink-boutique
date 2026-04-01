import { useState, useEffect, useMemo } from "react";
import { supabase } from "../../lib/supabase";
import { styles } from "./OrderManagerStyles";
import { OrderRow } from "./OrderRow";
import { Search, Download, CheckCircle, AlertTriangle } from "lucide-react";

export default function OrderManager() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("pending");
  const [notification, setNotification] = useState(null);

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: null,
    isDestructive: false,
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select(
        `*, order_items (quantity, price_at_purchase, product_name_snapshot, variants (size_label, products (name, image_url)))`,
      )
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching orders:", error);
    else setOrders(data || []);
    setLoading(false);
  };

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const promptConfirm = (title, message, onConfirm, isDestructive = false) => {
    setModalConfig({
      isOpen: true,
      title,
      message,
      isDestructive,
      onConfirm: async () => {
        await onConfirm();
        setModalConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const tabCounts = useMemo(() => {
    const counts = {
      pending: 0,
      paid: 0,
      label_created: 0,
      shipped: 0,
      has_preorder: 0,
      has_notes: 0,
      all: orders.length,
    };

    orders.forEach((order) => {
      if (
        order.status === "pending" ||
        order.status === "payment_reported" ||
        order.status === "pending_contact"
      ) {
        counts.pending++;
      } else if (order.status === "paid" || order.status === "processing") {
        counts.paid++;
      } else if (order.status === "label_created") {
        counts.label_created++;
      } else if (order.status === "shipped") {
        counts.shipped++;
      }

      if (order.notes && order.notes.trim().length > 0) counts.has_notes++;

      try {
        let items = [];
        if (order.items)
          items =
            typeof order.items === "string"
              ? JSON.parse(order.items)
              : order.items;
        if (
          items.some(
            (item) => item.is_preorder === true || item.is_preorder === "true",
          )
        ) {
          counts.has_preorder++;
        }
      } catch (e) {}
    });

    return counts;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const s = search.toLowerCase();
      const matchesSearch =
        order.id.toLowerCase().includes(s) ||
        order.customer_email?.toLowerCase().includes(s) ||
        order.customer_name?.toLowerCase().includes(s);

      let matchesStatus = false;

      if (statusFilter === "all") {
        matchesStatus = true;
      } else if (statusFilter === "pending") {
        matchesStatus =
          order.status === "pending" ||
          order.status === "payment_reported" ||
          order.status === "pending_contact";
      } else if (statusFilter === "paid") {
        matchesStatus =
          order.status === "paid" || order.status === "processing";
      } else if (statusFilter === "has_notes") {
        matchesStatus = order.notes && order.notes.trim().length > 0;
      } else if (statusFilter === "has_preorder") {
        try {
          let items = [];
          if (order.items)
            items =
              typeof order.items === "string"
                ? JSON.parse(order.items)
                : order.items;
          matchesStatus = items.some(
            (item) => item.is_preorder === true || item.is_preorder === "true",
          );
        } catch (e) {
          matchesStatus = false;
        }
      } else {
        matchesStatus = order.status === statusFilter;
      }

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const stats = useMemo(() => {
    const confirmedPaidOrders = orders.filter(
      (o) =>
        o.status === "paid" ||
        o.status === "processing" ||
        o.status === "label_created" ||
        o.status === "shipped" ||
        o.status === "delivered",
    );
    const totalRevenue = confirmedPaidOrders.reduce(
      (sum, o) => sum + Number(o.total_amount || 0),
      0,
    );
    return { totalRevenue, totalOrders: confirmedPaidOrders.length };
  }, [orders]);

  // FIXED: Removed AusPost export logic so it won't crash
  const handleBulkExport = () => {
    if (filteredOrders.length === 0) return showToast("No orders to export");
    alert("CSV Export feature is currently disabled in this theme.");
  };

  const FilterTab = ({ id, label, color, count }) => {
    const isActive = statusFilter === id;
    const activeColor = color || "#f24c82";

    return (
      <button
        onClick={() => setStatusFilter(id)}
        style={{
          padding: "10px 20px",
          borderRadius: "9999px",
          fontSize: "0.9rem",
          fontWeight: "bold",
          cursor: "pointer",
          border: `2px solid ${isActive ? activeColor : "#ffdae9"}`,
          background: isActive ? activeColor : "white",
          color: isActive ? "white" : "#4a1d2e",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          transition: "all 0.2s ease",
        }}
      >
        <span>{label}</span>
        <span
          style={{
            background: isActive ? "rgba(255, 255, 255, 0.25)" : "#fff5f8",
            color: isActive ? "white" : "#4a1d2e",
            padding: "2px 10px",
            borderRadius: "12px",
            fontSize: "0.8rem",
            fontWeight: "bold",
            flexShrink: 0,
          }}
        >
          {count}
        </span>
      </button>
    );
  };

  return (
    <div style={{ position: "relative" }}>
      {/* STATS BAR */}
      <div
        style={{
          ...styles.statsContainer,
          background: "white",
          borderRadius: "24px",
          border: "2px solid #ffdae9",
          padding: "24px",
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
        }}
      >
        <div style={styles.statItem}>
          <span
            style={{
              ...styles.statLabel,
              color: "#4a1d2e",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            Total Paid Orders
          </span>
          <span
            style={{
              ...styles.statValue,
              color: "#f24c82",
              fontSize: "2.5rem",
              fontFamily: "Fredoka, sans-serif",
            }}
          >
            {stats.totalOrders}
          </span>
        </div>
        <div style={{ ...styles.statDivider, background: "#ffdae9" }} />
        <div style={styles.statItem}>
          <span
            style={{
              ...styles.statLabel,
              color: "#4a1d2e",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            Total Revenue
          </span>
          <span
            style={{
              ...styles.statValue,
              color: "#f24c82",
              fontSize: "2.5rem",
              fontFamily: "Fredoka, sans-serif",
            }}
          >
            ${stats.totalRevenue.toFixed(2)}
          </span>
        </div>
      </div>

      <div
        style={{
          ...styles.toolbar,
          marginTop: "30px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <FilterTab
            id="pending"
            label="Action Required (New)"
            color="#f24c82"
            count={tabCounts.pending}
          />
          <FilterTab
            id="paid"
            label="Approved (Paid)"
            color="#10b981"
            count={tabCounts.paid}
          />
          <FilterTab
            id="label_created"
            label="Label Created"
            color="#3b82f6"
            count={tabCounts.label_created}
          />
          <FilterTab
            id="shipped"
            label="Shipped"
            color="#8b5cf6"
            count={tabCounts.shipped}
          />
          <FilterTab
            id="has_preorder"
            label="Contains Pre-order"
            color="#f59e0b"
            count={tabCounts.has_preorder}
          />
          <FilterTab
            id="has_notes"
            label="With Notes"
            color="#ec4899"
            count={tabCounts.has_notes}
          />
          <FilterTab
            id="all"
            label="All"
            color="#4a1d2e"
            count={tabCounts.all}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            width: "100%",
            maxWidth: "500px",
          }}
        >
          <button
            onClick={handleBulkExport}
            style={{
              background: "#f24c82",
              color: "white",
              border: "none",
              padding: "12px 24px",
              borderRadius: "9999px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(242, 76, 130, 0.25)",
            }}
          >
            <Download size={18} /> Export
          </button>
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "white",
              padding: "12px 20px",
              borderRadius: "9999px",
              border: "2px solid #ffdae9",
            }}
          >
            <Search size={20} color="#f24c82" />
            <input
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                color: "#4a1d2e",
                fontWeight: "500",
                fontSize: "1rem",
              }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          ...styles.tableContainer,
          background: "transparent",
          border: "none",
          boxShadow: "none",
          marginTop: "30px",
        }}
      >
        {loading ? (
          <div
            style={{
              ...styles.emptyState,
              background: "white",
              borderRadius: "24px",
              border: "2px solid #ffdae9",
              padding: "60px",
              color: "#f24c82",
              fontWeight: "bold",
            }}
          >
            Loading Orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div
            style={{
              ...styles.emptyState,
              background: "white",
              borderRadius: "24px",
              border: "2px solid #ffdae9",
              padding: "60px",
              color: "#4a1d2e",
              fontWeight: "bold",
              fontSize: "1.2rem",
            }}
          >
            No orders match this filter.
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {filteredOrders.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onUpdate={fetchOrders}
                showToast={showToast}
                promptConfirm={promptConfirm}
              />
            ))}
          </div>
        )}
      </div>

      {notification && (
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            background: "#10b981",
            color: "white",
            padding: "16px 24px",
            borderRadius: "9999px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontWeight: "bold",
            boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.4)",
            zIndex: 9999,
          }}
        >
          <CheckCircle size={20} /> {notification}
        </div>
      )}
      {modalConfig.isOpen && (
        <ConfirmationModal
          config={modalConfig}
          onClose={() => setModalConfig((prev) => ({ ...prev, isOpen: false }))}
        />
      )}
    </div>
  );
}

function ConfirmationModal({ config, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(74, 29, 46, 0.4)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "white",
          padding: "32px",
          borderRadius: "32px",
          maxWidth: "450px",
          width: "90%",
          border: "2px solid #ffdae9",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          {config.isDestructive && (
            <div
              style={{
                background: "#fef2f2",
                padding: "12px",
                borderRadius: "full",
              }}
            >
              <AlertTriangle size={24} color="#e11d48" />
            </div>
          )}
          <h3
            style={{
              margin: 0,
              fontSize: "1.5rem",
              color: "#4a1d2e",
              fontFamily: "Fredoka, sans-serif",
            }}
          >
            {config.title}
          </h3>
        </div>
        <p
          style={{
            color: "#4a1d2e",
            opacity: 0.8,
            marginBottom: "32px",
            fontSize: "1.1rem",
            lineHeight: 1.5,
          }}
        >
          {config.message}
        </p>
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "14px 24px",
              borderRadius: "9999px",
              border: "2px solid #ffdae9",
              background: "white",
              color: "#4a1d2e",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={config.onConfirm}
            style={{
              padding: "14px 28px",
              borderRadius: "9999px",
              border: "none",
              background: config.isDestructive ? "#e11d48" : "#f24c82",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: `0 4px 14px ${config.isDestructive ? "#e11d4860" : "#f24c8260"}`,
            }}
          >
            Confirm Action
          </button>
        </div>
      </div>
    </div>
  );
}
