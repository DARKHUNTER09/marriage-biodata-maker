export default function FormField({ field, value, error, onChange }) {
  const { id, label, type, placeholder, options, required } = field;

  return (
    <div style={{ gridColumn: type === "textarea" ? "1 / -1" : undefined }}>
      <label style={{
        display: "block", fontSize: 12, marginBottom: 6, fontWeight: 500,
        color: error ? "#ef4444" : "var(--text-label)",
      }}>
        {label}
        {required && <span style={{ color: "#ef4444", marginLeft: 4 }}>*</span>}
      </label>

      {type === "select" ? (
        <select
          className={`field-input${error ? " error" : ""}`}
          value={value || ""}
          onChange={(e) => onChange(id, e.target.value)}
        >
          <option value="">Select {label}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>

      ) : type === "textarea" ? (
        <textarea
          className={`field-input${error ? " error" : ""}`}
          value={value || ""}
          onChange={(e) => onChange(id, e.target.value)}
          placeholder={placeholder}
          rows={3}
        />

      ) : (
        <input
          type={type}
          className={`field-input${error ? " error" : ""}`}
          value={value || ""}
          onChange={(e) => onChange(id, e.target.value)}
          placeholder={placeholder}
        />
      )}

      {error && (
        <div style={{ fontSize: 11, color: "#ef4444", marginTop: 4 }}>{error}</div>
      )}
    </div>
  );
}
