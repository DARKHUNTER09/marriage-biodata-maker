import { useEffect } from "react";
import { SECTIONS } from "../data/sections.js";
import { getPatternSVG } from "../utils/patterns.js";
import { loadGoogleFont } from "../hooks/useGoogleFont.js";

export default function BiodataPreview({ data, template: t, customFont, photo }) {
  const hf = customFont.heading || t.headerFont;
  const bf = customFont.body    || t.bodyFont;

  useEffect(() => {
    loadGoogleFont(hf);
    loadGoogleFont(bf);
  }, [hf, bf]);

  const val = (id) => data[id] || "";
  const has = (id) => !!data[id];

  const age = data.dob
    ? new Date().getFullYear() - new Date(data.dob).getFullYear()
    : null;

  const highlights = [
    { label: "Age",       val: age ? `${age} yrs` : "" },
    { label: "Height",    val: val("height") },
    { label: "Religion",  val: val("religion") },
    { label: "Education", val: val("education") },
  ].filter((h) => h.val);

  return (
    <div
      id="biodata-preview"
      style={{
        background: t.bg,
        backgroundImage: getPatternSVG(t.pattern, t.accent),
        fontFamily: bf,
        color: t.text,
        minHeight: "100%",
        padding: "32px 24px",
        position: "relative",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 28,
          borderBottom: `2px solid ${t.border}`,
          paddingBottom: 24,
        }}
      >
        <div
          style={{
            fontSize: 10,
            letterSpacing: 4,
            color: t.subtext,
            fontFamily: bf,
            marginBottom: 8,
            textTransform: "uppercase",
          }}
        >
          {/* ॐ श्री गणेशाय नमः */}
        </div>

        <h1
          style={{
            fontFamily: hf,
            color: t.accent,
            fontSize: 32,
            fontWeight: 700,
            margin: "0 0 4px",
            lineHeight: 1.2,
          }}
        >
          {val("fullName") || "Your Name"}
        </h1>

        <div style={{ color: t.subtext, fontSize: 14, fontFamily: bf, letterSpacing: 1 }}>
          Marriage Biodata
        </div>

        {/* Profile photo */}
        {photo && (
          <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
            <img
              src={photo}
              alt="Profile"
              style={{
                width: 110,
                height: 110,
                borderRadius: "50%",
                objectFit: "cover",
                border: `3px solid ${t.accent}`,
                boxShadow: `0 0 0 6px ${t.cardBg}`,
              }}
            />
          </div>
        )}

        {/* Key highlights row */}
        {highlights.length > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 20,
              marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            {highlights.map((h) => (
              <div key={h.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 10,
                    color: t.subtext,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {h.label}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: t.accent,
                    fontWeight: 600,
                    fontFamily: hf,
                  }}
                >
                  {h.val}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Sections ── */}
      {SECTIONS.map((section) => {
        const filled = section.fields.filter((f) => has(f.id));
        if (filled.length === 0) return null;
        return (
          <div
            key={section.id}
            style={{
              background: t.cardBg,
              border: `1px solid ${t.border}`,
              borderRadius: 8,
              padding: "16px 20px",
              marginBottom: 16,
            }}
          >
            {/* Section heading */}
            <div
              style={{
                fontFamily: hf,
                color: t.accent,
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: 2,
                paddingBottom: 8,
                borderBottom: `1px solid ${t.border}`,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 16 }}>{section.icon}</span>
              {section.label}
            </div>

            {/* Fields grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "8px 24px",
              }}
            >
              {filled.map((field) => (
                <div key={field.id} style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      color: t.subtext,
                      fontFamily: bf,
                      fontSize: 10,
                      letterSpacing: 0.5,
                      textTransform: "uppercase",
                    }}
                  >
                    {field.label}
                  </span>
                  <span
                    style={{
                      color: t.text,
                      fontFamily: bf,
                      fontSize: 13,
                      fontWeight: 500,
                      wordBreak: "break-word",
                    }}
                  >
                    {val(field.id)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* ── Footer ── */}
      <div
        style={{
          textAlign: "center",
          marginTop: 20,
          paddingTop: 16,
          borderTop: `1px solid ${t.border}`,
          color: t.subtext,
          fontSize: 11,
          fontFamily: bf,
        }}
      >
        {(val("contactPerson") || val("fatherName")) && (
          <div style={{ marginBottom: 4 }}>
            Contact: {val("contactPerson") || val("fatherName")}
          </div>
        )}
        <div>
          {val("phone")}
          {val("email") ? ` • ${val("email")}` : ""}
        </div>
        <div style={{ marginTop: 8, fontSize: 10, opacity: 0.5 }}>
          ❦ Created with Marriage Biodata Maker ❦
        </div>
      </div>
    </div>
  );
}
