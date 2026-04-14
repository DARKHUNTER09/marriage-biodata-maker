import { useRef } from "react";

export default function PhotoUpload({ photo, onPhoto }) {
  const fileRef = useRef(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onPhoto(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{
      marginBottom: 20, padding: 16,
      background: "var(--bg-card)",
      borderRadius: 10,
      border: "1px solid var(--border-default)",
    }}>
      <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
        Profile Photo
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {photo ? (
          <img src={photo} alt="Profile" style={{
            width: 72, height: 72, borderRadius: "50%",
            objectFit: "cover", border: "2px solid var(--accent)", flexShrink: 0,
          }} />
        ) : (
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            background: "var(--border-default)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, flexShrink: 0,
          }}>
            👤
          </div>
        )}
        <div>
          <button
            className="dl-btn" type="button"
            style={{
              background: "var(--bg-card-hover)", color: "var(--accent-light)",
              border: "1px solid var(--border-default)", fontSize: 13, padding: "8px 16px",
            }}
            onClick={() => fileRef.current?.click()}
          >
            {photo ? "Change Photo" : "Upload Photo"}
          </button>
          {photo && (
            <button
              className="dl-btn" type="button"
              style={{ background: "transparent", color: "var(--text-secondary)", border: "none", fontSize: 12, padding: "8px 12px" }}
              onClick={() => onPhoto(null)}
            >
              Remove
            </button>
          )}
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>JPG, PNG up to 5MB</div>
        </div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleChange} />
    </div>
  );
}
