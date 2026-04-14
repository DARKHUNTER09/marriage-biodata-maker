import { SECTIONS } from "../data/sections.js";
import FormField from "./FormField.jsx";
import PhotoUpload from "./PhotoUpload.jsx";

export default function FormSection({ activeSection, setActiveSection, formData, errors, onChange, photo, onPhoto, completedSections }) {
  const section = SECTIONS[activeSection];

  return (
    <div>
      {/* Section heading */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <span style={{ fontSize: 24 }}>{section.icon}</span>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>
            {section.label}
          </h2>
          <p style={{ margin: "2px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
            {section.fields.filter((f) => f.required).length} required field
            {section.fields.filter((f) => f.required).length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {activeSection === 0 && <PhotoUpload photo={photo} onPhoto={onPhoto} />}

      <div className="form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {section.fields.map((field) => (
          <FormField
            key={field.id}
            field={field}
            value={formData[field.id]}
            error={errors[field.id]}
            onChange={onChange}
          />
        ))}
      </div>

      {/* Navigation */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginTop: 32, paddingTop: 20, borderTop: "1px solid var(--border-section)",
      }}>
        <button
          className="dl-btn"
          style={{ background: "var(--bg-card)", color: "var(--text-secondary)", border: "1px solid var(--border-default)", opacity: activeSection === 0 ? 0.4 : 1 }}
          onClick={() => setActiveSection((p) => Math.max(0, p - 1))}
          disabled={activeSection === 0}
        >
          ← Previous
        </button>

        <div style={{ display: "flex", gap: 6 }}>
          {SECTIONS.map((_, i) => (
            <div
              key={i}
              onClick={() => setActiveSection(i)}
              style={{
                width: i === activeSection ? 20 : 8, height: 8, borderRadius: 4,
                background: i === activeSection ? "var(--accent)" : completedSections[i] ? "#22c55e" : "var(--border-default)",
                cursor: "pointer", transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>

        <button
          className="dl-btn"
          style={{ background: "var(--accent)", color: "#fff", opacity: activeSection === SECTIONS.length - 1 ? 0.4 : 1 }}
          onClick={() => setActiveSection((p) => Math.min(SECTIONS.length - 1, p + 1))}
          disabled={activeSection === SECTIONS.length - 1}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
