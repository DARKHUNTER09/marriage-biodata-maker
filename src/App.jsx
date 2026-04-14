import { useState } from "react";
import { SECTIONS, REQUIRED_FIELDS } from "./data/sections.js";
import { TEMPLATES } from "./data/templates.js";
import { useTheme } from "./context/ThemeContext.jsx";
import { sendToN8n }   from "./utils/n8n.js";
import { exportPDF }   from "./utils/exportPDF.js";
import { exportWord }  from "./utils/exportWord.js";

import Header           from "./components/Header.jsx";
import Sidebar          from "./components/Sidebar.jsx";
import FormSection      from "./components/FormSection.jsx";
import TemplateSelector from "./components/TemplateSelector.jsx";
import FontEditor       from "./components/FontEditor.jsx";
import PreviewPanel     from "./components/PreviewPanel.jsx";
import Toast            from "./components/Toast.jsx";

export default function App() {
  const { isDark, toggle: toggleTheme } = useTheme();

  // ── State ──────────────────────────────────────────────────────────────────
  const [activeSection,    setActiveSection]    = useState(0);
  const [formData,         setFormData]         = useState({});
  const [errors,           setErrors]           = useState({});
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [customFont,       setCustomFont]       = useState({ heading: "", body: "" });
  const [photo,            setPhoto]            = useState(null);
  const [activeTab,        setActiveTab]        = useState("form");
  const [showPreview,      setShowPreview]      = useState(false);
  const [downloading,      setDownloading]      = useState(false);
  const [downloadType,     setDownloadType]     = useState(null);
  const [toast,            setToast]            = useState(null);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => { const n = { ...prev }; delete n[id]; return n; });
  };

  const validateRequired = () => {
    const errs = {};
    REQUIRED_FIELDS.forEach(({ id, label }) => {
      if (!formData[id]) errs[id] = `${label} is required`;
    });
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstErrId = Object.keys(errs)[0];
      const sectionIdx = SECTIONS.findIndex((s) => s.fields.some((f) => f.id === firstErrId));
      if (sectionIdx >= 0) setActiveSection(sectionIdx);
      return false;
    }
    return true;
  };

  // ── Download handlers ──────────────────────────────────────────────────────
  const handleDownloadPDF = async () => {
    if (!validateRequired()) {
      showToast("Please fill all required fields before downloading.", "error");
      return;
    }
    setDownloading(true);
    setDownloadType("pdf");
    await sendToN8n("pdf", formData, selectedTemplate.name);
    try {
      await exportPDF(formData.fullName, selectedTemplate.bg);
      showToast("PDF downloaded successfully! 🎉");
    } catch (err) {
      console.error(err);
      showToast("PDF export failed. Please try again.", "error");
    }
    setDownloading(false);
    setDownloadType(null);
  };

  const handleDownloadWord = async () => {
    if (!validateRequired()) {
      showToast("Please fill all required fields before downloading.", "error");
      return;
    }
    setDownloading(true);
    setDownloadType("word");
    await sendToN8n("word", formData, selectedTemplate.name);
    try {
      await exportWord(formData, selectedTemplate.accent);
      showToast("Word document downloaded! 🎉");
    } catch (err) {
      console.error(err);
      showToast("Word export failed. Please try again.", "error");
    }
    setDownloading(false);
    setDownloadType(null);
  };

  // ── Derived ────────────────────────────────────────────────────────────────
  const completedSections = SECTIONS.map((s) => s.fields.some((f) => formData[f.id]));
  const requiredMissing   = REQUIRED_FIELDS.filter((f) => !formData[f.id]).length;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-page)",
      color: "var(--text-primary)",
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      <Toast toast={toast} />

      <Header
        requiredMissing={requiredMissing}
        downloading={downloading}
        downloadType={downloadType}
        onPDF={handleDownloadPDF}
        onWord={handleDownloadWord}
        onPreview={() => setShowPreview(true)}
        isDark={isDark}
        onThemeToggle={toggleTheme}
      />

      <div
        className="main-layout"
        style={{
          display: "flex",
          maxWidth: 1400,
          margin: "0 auto",
          height: "calc(100vh - 60px)",
        }}
      >
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          completedSections={completedSections}
          errors={errors}
        />

        {/* Main form area */}
        <div style={{ flex: 1, overflowY: "auto", background: "var(--bg-page)" }}>

          {/* Tab bar */}
          <div style={{
            borderBottom: "1px solid var(--border-section)",
            padding: "0 24px",
            display: "flex",
            gap: 4,
            position: "sticky",
            top: 0,
            background: "var(--bg-page)",
            zIndex: 10,
          }}>
            {[
              ["form",      "📋 Form"],
              ["templates", "🎨 Templates"],
              ["fonts",     "🔤 Fonts"],
            ].map(([id, label]) => (
              <button
                key={id}
                className={`tab-btn${activeTab === id ? " active" : ""}`}
                onClick={() => setActiveTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ padding: 24, maxWidth: 700 }}>
            {activeTab === "form" && (
              <FormSection
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                formData={formData}
                errors={errors}
                onChange={handleChange}
                photo={photo}
                onPhoto={setPhoto}
                completedSections={completedSections}
              />
            )}
            {activeTab === "templates" && (
              <TemplateSelector
                selected={selectedTemplate}
                onSelect={setSelectedTemplate}
                previewName={formData.fullName}
              />
            )}
            {activeTab === "fonts" && (
              <FontEditor
                customFont={customFont}
                setCustomFont={setCustomFont}
                template={selectedTemplate}
                formData={formData}
              />
            )}
          </div>
        </div>

        <PreviewPanel
          formData={formData}
          template={selectedTemplate}
          customFont={customFont}
          photo={photo}
          isOpen={showPreview}
          onClose={() => setShowPreview(false)}
          downloading={downloading}
          downloadType={downloadType}
          onPDF={handleDownloadPDF}
          onWord={handleDownloadWord}
        />
      </div>
    </div>
  );
}
