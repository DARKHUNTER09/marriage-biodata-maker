export default function Header({
  requiredMissing,
  downloading,
  downloadType,
  onPDF,
  onWord,
  onPreview,
  isDark,
  onThemeToggle,
}) {
  return (
    <div style={{
      background: "var(--bg-header)",
      borderBottom: "1px solid var(--border-section)",
      padding: "0 24px",
      boxShadow: "var(--shadow-header)",
      transition: "background 0.25s ease",
    }}>
      <div style={{
        maxWidth: 1400,
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 60,
      }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>
            💍
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", letterSpacing: 0.3 }}>
              BiodataMaker
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1 }}>
              Marriage Biodata Creator
            </div>
          </div>
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

          {/* Required badge — desktop only */}
          <div className="header-required-badge" style={{ display: "flex" }}>
            {requiredMissing > 0 && (
              <div style={{
                fontSize: 12, color: "#f59e0b",
                background: isDark ? "#1c1500" : "#fef9ee",
                border: "1px solid #78350f",
                borderRadius: 6, padding: "4px 10px",
              }}>
                {requiredMissing} required field{requiredMissing > 1 ? "s" : ""} missing
              </div>
            )}
          </div>

          {/* Preview btn — mobile only */}
          <button
            className="dl-btn header-preview-btn"
            style={{
              background: "var(--bg-card-hover)",
              color: "var(--accent-light)",
              border: "1px solid var(--border-default)",
              fontSize: 13, padding: "8px 16px", display: "none",
            }}
            onClick={onPreview}
          >
            👁 Preview
          </button>

          {/* Theme toggle */}
          <button
            className="theme-toggle"
            onClick={onThemeToggle}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle theme"
          >
            {isDark ? "☀️" : "🌙"}
          </button>

          <button
            className="dl-btn"
            style={{ background: "#e44c6b", color: "#fff", fontSize: 13, padding: "8px 16px" }}
            onClick={onPDF}
            disabled={downloading}
          >
            {downloading && downloadType === "pdf" ? "⏳ Exporting..." : "⬇ PDF"}
          </button>

          <button
            className="dl-btn"
            style={{ background: "#2563eb", color: "#fff", fontSize: 13, padding: "8px 16px" }}
            onClick={onWord}
            disabled={downloading}
          >
            {downloading && downloadType === "word" ? "⏳ Exporting..." : "📝 Word"}
          </button>
        </div>
      </div>
    </div>
  );
}
