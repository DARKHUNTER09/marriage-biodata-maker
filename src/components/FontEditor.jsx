import { FONTS } from "../data/templates.js";
import { loadGoogleFont } from "../hooks/useGoogleFont.js";
import { getPatternSVG } from "../utils/patterns.js";

export default function FontEditor({ customFont, setCustomFont, template, formData }) {
  const hf = customFont.heading || template.headerFont;
  const bf = customFont.body    || template.bodyFont;

  const rows = [
    { key: "heading", label: "Heading Font", options: FONTS.heading, preview: "Marriage Biodata" },
    { key: "body",    label: "Body Font",    options: FONTS.body,    preview: "Personal Details & Information" },
  ];

  return (
    <div>
      <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>
        Typography Editor
      </h2>
      <p style={{ margin: "0 0 24px", color: "var(--text-muted)", fontSize: 13 }}>
        Customize fonts for headings and body text
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        {rows.map(({ key, label, options, preview }) => {
          const current = customFont[key] || template[key === "heading" ? "headerFont" : "bodyFont"];
          return (
            <div key={key} style={{
              background: "var(--bg-card)", border: "1px solid var(--border-default)", borderRadius: 12, padding: 20,
            }}>
              <label style={{ display: "block", fontSize: 12, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
                {label}
              </label>
              <select
                className="font-select"
                value={current}
                onChange={(e) => {
                  loadGoogleFont(e.target.value);
                  setCustomFont((p) => ({ ...p, [key]: e.target.value }));
                }}
              >
                {options.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
              <div style={{
                marginTop: 16, padding: 16,
                background: "var(--bg-page)", borderRadius: 8,
                fontFamily: current, color: template.accent,
                fontSize: key === "heading" ? 24 : 16,
                fontWeight: key === "heading" ? 700 : 400,
              }}>
                {preview}
              </div>
            </div>
          );
        })}
      </div>

      {/* Combined preview */}
      <div style={{ marginTop: 20, padding: 16, background: "var(--bg-card)", borderRadius: 10, border: "1px solid var(--border-default)" }}>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>Current combination preview</div>
        <div style={{
          background: template.bg,
          backgroundImage: getPatternSVG(template.pattern, template.accent),
          borderRadius: 8, padding: 20, textAlign: "center",
        }}>
          <div style={{ fontFamily: hf, color: template.accent, fontSize: 22, fontWeight: 700 }}>
            {formData.fullName || "Your Name"}
          </div>
          <div style={{ fontFamily: bf, color: template.subtext, fontSize: 13, marginTop: 6 }}>
            {formData.occupation || "Your Occupation"} • {formData.height || "Height"} • {formData.religion || "Religion"}
          </div>
        </div>
      </div>
    </div>
  );
}
