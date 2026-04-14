import { SECTIONS } from "../data/sections.js";

export default function Sidebar({ activeSection, setActiveSection, completedSections, errors }) {
  return (
    <div
      className="sidebar"
      style={{
        width: 240, flexShrink: 0,
        background: "var(--bg-sidebar)",
        borderRight: "1px solid var(--border-section)",
        overflowY: "auto",
        padding: "16px 12px",
        display: "flex", flexDirection: "column", gap: 4,
        transition: "background 0.25s ease",
      }}
    >
      <div
        className="sidebar-label"
        style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: 2, textTransform: "uppercase", padding: "4px 14px 8px" }}
      >
        Sections
      </div>

      {SECTIONS.map((s, i) => {
        const hasError    = s.fields.some((f) => f.required && errors[f.id]);
        const isCompleted = completedSections[i];
        const isActive    = activeSection === i;
        return (
          <button
            key={s.id}
            className={`section-btn${isActive ? " active" : ""}`}
            onClick={() => setActiveSection(i)}
            style={{ position: "relative" }}
          >
            <span className="section-btn-icon" style={{ fontSize: 16 }}>{s.icon}</span>
            <span className="section-btn-label" style={{ flex: 1 }}>{s.label}</span>
            {(isCompleted || hasError) && (
              <span
                className="section-btn-dot"
                style={{
                  width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                  background: hasError ? "#ef4444" : "#22c55e",
                }}
              />
            )}
          </button>
        );
      })}

      <div className="sidebar-progress" style={{ flex: 1 }} />

      <div className="sidebar-progress" style={{ padding: "12px 0", borderTop: "1px solid var(--border-section)", marginTop: 8 }}>
        <div style={{ fontSize: 11, color: "var(--text-muted)", padding: "0 14px 8px" }}>Progress</div>
        <div style={{ padding: "0 14px" }}>
          <div style={{ background: "var(--border-section)", borderRadius: 4, height: 4, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${(completedSections.filter(Boolean).length / SECTIONS.length) * 100}%`,
              background: "linear-gradient(90deg, var(--accent), var(--accent-light))",
              transition: "width 0.5s ease",
              borderRadius: 4,
            }} />
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>
            {completedSections.filter(Boolean).length}/{SECTIONS.length} sections filled
          </div>
        </div>
      </div>
    </div>
  );
}
