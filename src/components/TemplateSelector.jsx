import { TEMPLATES } from "../data/templates.js";
import { getPatternSVG } from "../utils/patterns.js";

export default function TemplateSelector({ selected, onSelect, previewName }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>
        Choose Template
      </h2>
      <p style={{ margin: "0 0 24px", color: "var(--text-muted)", fontSize: 13 }}>
        Select a design theme for your biodata
      </p>
      <div className="template-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {TEMPLATES.map((tmpl) => (
          <div
            key={tmpl.id}
            className={`template-card${selected.id === tmpl.id ? " selected" : ""}`}
            onClick={() => onSelect(tmpl)}
          >
            <div style={{
              height: 100,
              background: tmpl.bg,
              backgroundImage: getPatternSVG(tmpl.pattern, tmpl.accent),
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
            }}>
              <div style={{ fontFamily: tmpl.headerFont, color: tmpl.accent, fontSize: 15, fontWeight: 700, textAlign: "center", padding: "0 8px" }}>
                {previewName || "Your Name"}
              </div>
              <div style={{ width: 30, height: 2, background: tmpl.accent, opacity: 0.6 }} />
              <div style={{ fontFamily: tmpl.bodyFont, color: tmpl.subtext, fontSize: 10 }}>
                Marriage Biodata
              </div>
            </div>
            <div className="template-card-label">
              <span style={{ fontSize: 12, color: "var(--text-primary)" }}>{tmpl.name}</span>
              {selected.id === tmpl.id && <span style={{ color: "var(--accent)", fontSize: 14 }}>✓</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
