import { useState, useMemo } from "react";
import { supabase } from "../../lib/supabase";
import { styles } from "./OrderManagerStyles";
import {
  ExternalLink,
  Edit2,
  Save,
  ChevronDown,
  ChevronUp,
  Truck,
  MapPin,
  Package,
  Phone,
  Mail,
  User,
  Zap,
  MessageCircle,
  Send,
  Tag,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Image as ImageIcon,
  XCircle,
} from "lucide-react";

export function OrderRow({ order, onUpdate, showToast, promptConfirm }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [noteText, setNoteText] = useState(order.notes || "");
  const [quickTracking, setQuickTracking] = useState(
    order.tracking_number || "",
  );
  const [selectedStatus, setSelectedStatus] = useState("label_created");

  const [formData, setFormData] = useState({
    status: order.status,
    tracking: order.tracking_number || "",
    name: order.customer_name || "",
    email: order.customer_email || "",
    phone: order.shipping_address?.phone || "",
    line1: order.shipping_address?.line1 || "",
    line2: order.shipping_address?.line2 || "",
    city: order.shipping_address?.city || "",
    state: order.shipping_address?.state || "",
    postal_code: order.shipping_address?.postal_code || "",
    country: order.shipping_address?.country || "AU",
    shipping_method: order.shipping_method || "standard",
    notes: order.notes || "",
  });

  const displayItems = useMemo(() => {
    try {
      if (order.order_items && order.order_items.length > 0)
        return order.order_items;
      if (order.items)
        return typeof order.items === "string"
          ? JSON.parse(order.items)
          : order.items;
      return [];
    } catch (e) {
      return [];
    }
  }, [order.order_items, order.items]);

  const formatAUSDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-AU", {
      timeZone: "Australia/Melbourne",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleApprovePayment = async () => {
    promptConfirm(
      "Confirm Payment",
      "Mark as Paid? This will move it to the Paid tab.",
      async () => {
        const { error } = await supabase
          .from("orders")
          .update({ status: "paid" })
          .eq("id", order.id);
        if (!error) {
          showToast("Payment Approved");
          onUpdate();
        }
      },
    );
  };

  const handleRejectPayment = async () => {
    promptConfirm(
      "Reject",
      "Cancel this order? This cannot be undone.",
      async () => {
        const { error } = await supabase
          .from("orders")
          .update({ status: "cancelled" })
          .eq("id", order.id);
        if (!error) {
          showToast("Order Cancelled");
          onUpdate();
        }
      },
      true,
    );
  };

  const handleSaveNote = async () => {
    const { error } = await supabase
      .from("orders")
      .update({ notes: noteText })
      .eq("id", order.id);
    if (!error) {
      showToast("Note saved!");
      setFormData({ ...formData, notes: noteText });
      onUpdate();
    }
  };

  const handleUpdateStatus = () => {
    if (!selectedStatus) return;
    promptConfirm(
      "Update Status",
      `Mark as ${selectedStatus.replace("_", " ")}?`,
      async () => {
        const { error } = await supabase
          .from("orders")
          .update({ status: selectedStatus, tracking_number: quickTracking })
          .eq("id", order.id);
        if (!error) {
          showToast(`Updated to ${selectedStatus}`);
          onUpdate();
        }
      },
    );
  };

  const handleSaveEdit = async () => {
    try {
      const { error } = await supabase
        .from("orders")
        .update({
          customer_name: formData.name,
          customer_email: formData.email,
          shipping_method: formData.shipping_method,
          notes: formData.notes,
          shipping_address: {
            phone: formData.phone,
            line1: formData.line1,
            line2: formData.line2,
            city: formData.city,
            state: formData.state,
            postal_code: formData.postal_code,
            country: formData.country,
          },
        })
        .eq("id", order.id);
      if (error) throw error;
      showToast("Order updated!");
      setNoteText(formData.notes);
      setIsEditing(false);
      onUpdate();
    } catch (err) {
      showToast("Error updating order.");
    }
  };

  const handleDeleteOrder = async () => {
    promptConfirm(
      "Delete Order",
      "Are you absolutely sure?",
      async () => {
        try {
          const { error } = await supabase
            .from("orders")
            .delete()
            .eq("id", order.id);
          if (error) throw error;
          showToast("Order deleted!");
          onUpdate();
        } catch (err) {
          showToast("Failed to delete.");
        }
      },
      true,
    );
  };

  // Themed Status Colors
  const getStatusStyle = (s) => {
    switch (s) {
      case "pending":
      case "payment_reported":
        return {
          bg: "#fff7ed",
          color: "#ea580c",
          border: "#fed7aa",
          label: "Verify Payment",
        };
      case "paid":
      case "processing":
        return {
          bg: "#ecfdf5",
          color: "#059669",
          border: "#a7f3d0",
          label: "Paid",
        };
      case "label_created":
        return {
          bg: "#f0fdfa",
          color: "#0d9488",
          border: "#99f6e4",
          label: "Label Created",
        };
      case "shipped":
        return {
          bg: "#f3e8ff",
          color: "#9333ea",
          border: "#e9d5ff",
          label: "Shipped",
        };
      case "cancelled":
        return {
          bg: "#fef2f2",
          color: "#e11d48",
          border: "#fecdd3",
          label: "Cancelled",
        };
      default:
        return { bg: "#fff5f8", color: "#4a1d2e", border: "#ffdae9", label: s };
    }
  };

  const sStyle = getStatusStyle(order.status);
  const isExpress = order.shipping_method?.toLowerCase() === "express";

  return (
    <div style={styles.orderRow}>
      <div
        style={styles.rowHeader}
        onClick={() => !isEditing && setIsExpanded(!isExpanded)}
      >
        <div style={styles.colInfo}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            <div style={styles.primaryText}>
              {order.customer_name || "Guest"}
            </div>
            {order.notes && (
              <MessageCircle size={14} color="#f24c82" title="Has Notes" />
            )}
            {order.discount_code && (
              <span
                style={{
                  background: "#f0fdf4",
                  color: "#166534",
                  padding: "2px 8px",
                  borderRadius: "8px",
                  fontSize: "0.7rem",
                  fontWeight: "bold",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  border: "1px solid #bbf7d0",
                }}
              >
                <Tag size={10} /> {order.discount_code.toUpperCase()}
              </span>
            )}
          </div>
          <div style={styles.metaText}>
            #{order.id.slice(0, 8)} • {formatAUSDate(order.created_at)}
            {isExpress ? (
              <span
                style={{
                  marginLeft: "8px",
                  background: "#fef2f2",
                  color: "#e11d48",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  fontSize: "0.65rem",
                  fontWeight: "bold",
                  border: "1px solid #fecdd3",
                }}
              >
                <Zap size={10} style={{ display: "inline" }} /> EXPRESS
              </span>
            ) : (
              <span
                style={{
                  marginLeft: "8px",
                  background: "#fefce8",
                  color: "#ca8a04",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  fontSize: "0.65rem",
                  fontWeight: "bold",
                  border: "1px solid #fef08a",
                }}
              >
                <Truck size={10} style={{ display: "inline" }} /> STANDARD
              </span>
            )}
          </div>
        </div>

        <div style={styles.colStatus}>
          <span
            style={{
              ...styles.badge,
              backgroundColor: sStyle.bg,
              color: sStyle.color,
              borderColor: sStyle.border,
            }}
          >
            {sStyle.label}
          </span>
        </div>

        <div style={styles.colTotal}>
          ${Number(order.total_amount || 0).toFixed(2)}
        </div>
        <button style={styles.iconBtn}>
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {isExpanded && (
        <div style={styles.expandedPanel}>
          {isEditing ? (
            <div
              style={{
                padding: "20px",
                background: "white",
                borderRadius: "16px",
                border: "2px solid #ffdae9",
              }}
            >
              <div style={styles.sectionTitle}>
                <Edit2 size={16} /> Edit Order Details
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    Customer Name
                  </label>
                  <input
                    style={styles.input}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    Email
                  </label>
                  <input
                    style={styles.input}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    Phone
                  </label>
                  <input
                    style={styles.input}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    Shipping Method
                  </label>
                  <select
                    style={styles.input}
                    value={formData.shipping_method}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        shipping_method: e.target.value,
                      })
                    }
                  >
                    <option value="standard">Standard</option>
                    <option value="express">Express</option>
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    Address Line 1
                  </label>
                  <input
                    style={styles.input}
                    value={formData.line1}
                    onChange={(e) =>
                      setFormData({ ...formData, line1: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    Address Line 2
                  </label>
                  <input
                    style={styles.input}
                    value={formData.line2}
                    onChange={(e) =>
                      setFormData({ ...formData, line2: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: "#f24c82",
                      marginBottom: "8px",
                      display: "block",
                    }}
                  >
                    City
                  </label>
                  <input
                    style={styles.input}
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  />
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "10px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: "bold",
                        color: "#f24c82",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      State
                    </label>
                    <input
                      style={styles.input}
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: "bold",
                        color: "#f24c82",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      Postcode
                    </label>
                    <input
                      style={styles.input}
                      value={formData.postal_code}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          postal_code: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  onClick={() => setIsEditing(false)}
                  style={styles.secondaryBtn}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  style={{
                    ...styles.actionBtn,
                    background: "#10b981",
                    boxShadow: "none",
                  }}
                >
                  <Save size={16} /> Save Changes
                </button>
              </div>
            </div>
          ) : (
            <>
              {(order.status === "pending" ||
                order.status === "payment_reported") && (
                <div
                  style={{
                    background: "white",
                    border: "2px solid #fed7aa",
                    borderRadius: "16px",
                    padding: "20px",
                    marginBottom: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      color: "#ea580c",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "1.1rem",
                    }}
                  >
                    <AlertTriangle size={20} /> Verify Payment
                  </h4>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={handleRejectPayment}
                      style={{
                        background: "#fef2f2",
                        color: "#e11d48",
                        border: "2px solid #fecdd3",
                        padding: "10px 20px",
                        borderRadius: "12px",
                        fontWeight: "bold",
                        cursor: "pointer",
                      }}
                    >
                      Cancel Order
                    </button>
                    <button
                      onClick={handleApprovePayment}
                      style={{
                        background: "#10b981",
                        color: "white",
                        border: "none",
                        padding: "10px 20px",
                        borderRadius: "12px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <CheckCircle size={18} /> Approve to Paid
                    </button>
                  </div>
                </div>
              )}

              <div style={styles.panelGrid}>
                <div style={{ gridColumn: "span 2" }}>
                  <div style={styles.sectionTitle}>
                    <Package size={16} /> Items Ordered
                  </div>
                  <div style={styles.itemsTable}>
                    {displayItems.map((item, i) => (
                      <div key={i} style={styles.itemRow}>
                        <span style={styles.itemQty}>{item.quantity}x</span>
                        <div style={styles.itemInfo}>
                          <span style={styles.itemName}>
                            {item.product_name_snapshot ||
                              item.name ||
                              "Product"}
                          </span>
                          <span style={styles.variantLabel}>
                            {item.variants?.size_label || item.variant || ""}
                          </span>
                        </div>
                        <span style={styles.itemPrice}>
                          $
                          {(item.price_at_purchase || item.price || 0).toFixed(
                            2,
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: "24px" }}>
                    <div style={styles.sectionTitle}>
                      <MessageCircle size={16} /> Private Notes
                    </div>
                    <div style={{ display: "flex", gap: "12px" }}>
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Details..."
                        style={styles.noteInput}
                        rows={2}
                      />
                      <button
                        onClick={handleSaveNote}
                        style={styles.saveNoteBtn}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>

                <div style={styles.detailCol}>
                  <div style={styles.sectionTitle}>
                    <User size={16} /> Customer Details
                  </div>
                  <div
                    style={{
                      background: "white",
                      padding: "20px",
                      borderRadius: "16px",
                      border: `2px solid ${styles.input.borderColor}`,
                      color: "#4a1d2e",
                      lineHeight: "1.6",
                      fontWeight: "500",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: "bold",
                        fontSize: "1.1rem",
                        marginBottom: "8px",
                      }}
                    >
                      {order.customer_name}
                    </div>
                    <div>{order.customer_email}</div>
                    <div>{order.shipping_address?.phone}</div>
                    <hr
                      style={{
                        margin: "16px 0",
                        borderTop: `2px dashed ${styles.input.borderColor}`,
                      }}
                    />
                    <div style={{ fontWeight: "bold", color: "#f24c82" }}>
                      {order.shipping_method?.toUpperCase() || "STANDARD"}{" "}
                      SHIPPING
                    </div>
                    <div>{order.shipping_address?.line1}</div>
                    <div>
                      {order.shipping_address?.city},{" "}
                      {order.shipping_address?.state}{" "}
                      {order.shipping_address?.postal_code}
                    </div>
                  </div>

                  <div
                    style={{
                      background: "white",
                      padding: "20px",
                      borderRadius: "16px",
                      border: `2px solid ${styles.input.borderColor}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: "bold",
                          color: "#f24c82",
                          display: "block",
                          marginBottom: "8px",
                        }}
                      >
                        Tracking Number
                      </label>
                      <input
                        placeholder="Tracking..."
                        value={quickTracking}
                        onChange={(e) => setQuickTracking(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: "bold",
                          color: "#f24c82",
                          display: "block",
                          marginBottom: "8px",
                        }}
                      >
                        Update Status
                      </label>
                      <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        style={styles.input}
                      >
                        <option value="paid">Paid</option>
                        <option value="label_created">Label Created</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </div>
                    <button
                      onClick={handleUpdateStatus}
                      style={styles.actionBtn}
                    >
                      Update Order
                    </button>
                    <button
                      onClick={() => setIsEditing(true)}
                      style={styles.secondaryBtn}
                    >
                      <Edit2 size={16} /> Edit Details
                    </button>
                    <button
                      onClick={handleDeleteOrder}
                      style={{
                        ...styles.secondaryBtn,
                        borderColor: "#fecdd3",
                        color: "#e11d48",
                        background: "#fff1f2",
                      }}
                    >
                      <Trash2 size={16} /> Delete Order
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
