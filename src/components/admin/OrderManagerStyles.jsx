// Theme Colors
const PRIMARY = "#f24c82";
const TEXT_DARK = "#4a1d2e";
const BORDER_COLOR = "#ffdae9";
const BG_LIGHT = "#fff5f8";

export const styles = {
  // --- STATS BAR ---
  statsContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1px 1fr 1px 1fr 1px 1fr",
    alignItems: "center",
    background: "white",
    padding: "24px",
    borderRadius: "24px",
    border: `2px solid ${BORDER_COLOR}`,
    marginBottom: "24px",
    overflowX: "auto",
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    padding: "0 10px",
  },
  statDivider: { width: "2px", height: "40px", background: BORDER_COLOR },
  statLabel: {
    fontSize: "0.85rem",
    fontWeight: "bold",
    color: TEXT_DARK,
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  statValue: {
    fontSize: "2rem",
    fontWeight: "800",
    color: PRIMARY,
    fontFamily: "Fredoka, sans-serif",
  },

  // --- TOOLBAR (Filter & Actions) ---
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "12px",
  },
  filterGroup: { display: "flex", gap: "8px", flexWrap: "wrap" },
  filterBtn: {
    padding: "10px 20px",
    borderRadius: "9999px",
    fontSize: "0.9rem",
    fontWeight: "bold",
    cursor: "pointer",
    border: "2px solid",
    transition: "all 0.2s",
  },

  // --- EXPORT BUTTON ---
  exportBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: PRIMARY,
    border: "none",
    color: "white",
    padding: "12px 24px",
    borderRadius: "9999px",
    fontSize: "0.95rem",
    fontWeight: "bold",
    cursor: "pointer",
    whiteSpace: "nowrap",
    minWidth: "fit-content",
    boxShadow: `0 4px 14px ${PRIMARY}40`,
  },
  searchWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    background: "white",
    border: `2px solid ${BORDER_COLOR}`,
    borderRadius: "9999px",
    padding: "12px 20px",
    width: "100%",
    maxWidth: "300px",
  },
  inputReset: {
    border: "none",
    outline: "none",
    fontSize: "1rem",
    width: "100%",
    color: TEXT_DARK,
    fontWeight: "500",
  },

  // --- TABLE CONTAINER ---
  tableContainer: {
    background: "transparent",
    borderRadius: "0",
    border: "none",
    overflow: "visible",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  emptyState: {
    padding: "60px",
    textAlign: "center",
    color: PRIMARY,
    fontSize: "1.1rem",
    fontWeight: "bold",
    background: "white",
    borderRadius: "24px",
    border: `2px solid ${BORDER_COLOR}`,
  },

  // --- ORDER ROW (Card Style) ---
  orderRow: {
    background: "white",
    borderRadius: "24px",
    border: `2px solid ${BORDER_COLOR}`,
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
    overflow: "hidden",
    transition: "all 0.3s ease",
    marginBottom: "0",
  },
  rowHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr auto",
    alignItems: "center",
    padding: "20px 24px",
    cursor: "pointer",
    gap: "12px",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
  },
  colInfo: { display: "flex", flexDirection: "column", gap: "4px" },
  primaryText: {
    fontSize: "1.1rem",
    fontWeight: "bold",
    color: TEXT_DARK,
    fontFamily: "Fredoka, sans-serif",
  },
  metaText: {
    fontSize: "0.85rem",
    color: TEXT_DARK,
    opacity: 0.7,
    fontWeight: "600",
  },

  colStatus: { textAlign: "center" },
  badge: {
    padding: "6px 14px",
    borderRadius: "9999px",
    fontSize: "0.75rem",
    fontWeight: "bold",
    textTransform: "uppercase",
    border: "2px solid",
    display: "inline-block",
    letterSpacing: "1px",
  },
  colTotal: { fontSize: "1.1rem", fontWeight: "bold", color: PRIMARY },

  actionIconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: TEXT_DARK,
    padding: "8px",
    borderRadius: "12px",
    transition: "background 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtn: {
    background: BG_LIGHT,
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    padding: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: TEXT_DARK,
    pointerEvents: "none",
  },

  // --- EXPANDED PANEL ---
  expandedPanel: {
    background: BG_LIGHT,
    padding: "24px",
    borderTop: `2px solid ${BORDER_COLOR}`,
    animation: "fadeIn 0.25s ease-out forwards",
  },
  sectionTitle: {
    fontSize: "0.9rem",
    fontWeight: "bold",
    color: PRIMARY,
    textTransform: "uppercase",
    marginBottom: "16px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    letterSpacing: "1px",
  },
  customerGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px 24px",
  },
  customerItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "0.95rem",
    color: TEXT_DARK,
    fontWeight: "500",
  },

  // --- ITEMS TABLE ---
  panelGrid: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" },
  itemsTable: {
    background: "white",
    borderRadius: "16px",
    border: `2px solid ${BORDER_COLOR}`,
    overflow: "hidden",
  },
  tableHeader: {
    display: "flex",
    background: BG_LIGHT,
    padding: "12px 16px",
    fontSize: "0.8rem",
    fontWeight: "bold",
    color: TEXT_DARK,
    textTransform: "uppercase",
  },
  itemRow: {
    display: "flex",
    alignItems: "center",
    padding: "16px",
    borderBottom: `1px solid ${BG_LIGHT}`,
    fontSize: "0.95rem",
  },
  itemQty: { width: "50px", fontWeight: "bold", color: PRIMARY },
  itemInfo: { flex: 1 },
  itemName: { fontWeight: "bold", color: TEXT_DARK, display: "block" },
  variantLabel: { fontSize: "0.85rem", color: TEXT_DARK, opacity: 0.7 },
  itemPrice: {
    width: "80px",
    textAlign: "right",
    fontWeight: "bold",
    color: PRIMARY,
  },

  // --- ACTIONS & NOTES ---
  detailCol: { display: "flex", flexDirection: "column", gap: "20px" },
  noteInput: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: `2px solid ${BORDER_COLOR}`,
    fontSize: "0.95rem",
    fontFamily: "inherit",
    resize: "vertical",
    outline: "none",
    color: TEXT_DARK,
  },
  saveNoteBtn: {
    background: PRIMARY,
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "0.9rem",
    boxShadow: `0 4px 10px ${PRIMARY}40`,
  },

  trackingBox: {
    background: "white",
    border: `2px solid ${BORDER_COLOR}`,
    borderRadius: "16px",
    padding: "16px",
    textAlign: "center",
  },
  trackingLink: {
    color: PRIMARY,
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "0.95rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },

  actionBtn: {
    flex: 1,
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: PRIMARY,
    color: "white",
    fontWeight: "bold",
    fontSize: "0.9rem",
    cursor: "pointer",
    transition: "all 0.2s",
    boxShadow: `0 4px 10px ${PRIMARY}40`,
  },
  secondaryBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: `2px dashed ${BORDER_COLOR}`,
    background: "white",
    color: TEXT_DARK,
    fontSize: "0.9rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontWeight: "bold",
  },

  // --- INPUT STYLES ---
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: `2px solid ${BORDER_COLOR}`,
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.2s",
    color: TEXT_DARK,
    fontWeight: "500",
  },
};

// CSS Injection for Animations & Mobile Tweaks
const styleTag = document.createElement("style");
styleTag.innerHTML = `
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
  @media (max-width: 768px) {
    div[style*="grid-template-columns: 1fr 1px 1fr"] { grid-template-columns: 1fr 1fr !important; gap: 20px 0 !important; }
    div[style*="width: 2px"] { display: none; }
    div[style*="grid-template-columns: 2fr 1fr 1fr auto"] { grid-template-columns: 1fr auto !important; gap: 16px !important; align-items: start !important; }
    div[style*="grid-template-columns: 2fr 1fr"] { grid-template-columns: 1fr !important; }
  }
`;
document.head.appendChild(styleTag);
