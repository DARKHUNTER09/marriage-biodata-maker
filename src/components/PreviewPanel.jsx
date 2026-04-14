import BiodataPreview from "./BiodataPreview.jsx";

export default function PreviewPanel({ formData, template, customFont, photo, isOpen, onClose, downloading, downloadType, onPDF, onWord }) {
  return (
    <div
      className={`preview-panel${isOpen ? " mobile-open" : ""}`}
      style={{
        width: 360, flexShrink: 0,
        background: "var(--bg-header)",
        borderLeft: "1px solid var(--border-section)",
        display: "flex", flexDirection: "column",
        transition: "background 0.25s ease",
      }}
    >
      {/* Toolbar */}
      <div style={{
        position: "sticky", top: 0,
        background: "var(--bg-header)",
        borderBottom: "1px solid var(--border-section)",
        padding: "10px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        zIndex: 5, flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Close — mobile only */}
          <button
            className="preview-close-btn dl-btn" type="button"
            style={{
              display: "none",
              background: "var(--bg-card)", color: "var(--text-secondary)",
              border: "1px solid var(--border-default)", fontSize: 13, padding: "6px 12px",
            }}
            onClick={onClose}
          >
            ✕ Close
          </button>
          <div style={{ fontSize: 12, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase" }}>
            Live Preview
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="dl-btn"
            style={{ background: "#e44c6b", color: "#fff", fontSize: 11, padding: "6px 12px" }}
            onClick={onPDF} disabled={downloading}
          >
            {downloading && downloadType === "pdf" ? "⏳" : "⬇ PDF"}
          </button>
          <button
            className="dl-btn"
            style={{ background: "#2563eb", color: "#fff", fontSize: 11, padding: "6px 12px" }}
            onClick={onWord} disabled={downloading}
          >
            {downloading && downloadType === "word" ? "⏳" : "📝 Word"}
          </button>
        </div>
      </div>

      {/* Scrollable preview */}
      <div style={{ overflowY: "auto", flex: 1 }}>
        <div style={{ transform: "scale(0.88)", transformOrigin: "top center", width: "113.6%" }}>
          <BiodataPreview data={formData} template={template} customFont={customFont} photo={photo} />
        </div>
      </div>
    </div>
  );
}
