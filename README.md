# 💍 Marriage Biodata Maker

A professional React + Vite web app to create, preview, and download marriage biodatas in PDF and Word format.

## Features

- 📝 **7 form sections** — Personal, Religion & Culture, Education & Career, Family, Contact, Partner Preference, About Me
- 🎨 **6 premium templates** — Royal Gold, Blush Garden, Royal Indigo, Emerald Prestige, Saffron Celebration, Midnight Blue
- 🔤 **Font editor** — 10 heading + 10 body Google Fonts, live preview
- 👁️ **Live preview panel** — updates instantly as you type
- 📸 **Profile photo upload**
- ✅ **Required field validation** — blocks download, highlights missing fields, jumps to that section
- ⬇️ **PDF export** — via html2canvas + jsPDF (multi-page)
- 📄 **Word export** — via docx.js with styled tables and accent colours
- 📡 **n8n webhook** — fires on every download with full form payload
- 📱 **Fully responsive** — horizontal scrollable section tabs on mobile, full-screen preview overlay

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
marriage-biodata/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component, all state + download logic
    ├── index.css             # Global styles + responsive breakpoints
    │
    ├── data/
    │   ├── sections.js       # All 7 form sections & 40+ fields
    │   └── templates.js      # 6 templates + Google Font lists
    │
    ├── hooks/
    │   └── useGoogleFont.js  # Dynamic Google Font loader
    │
    ├── utils/
    │   ├── patterns.js       # SVG background pattern generator
    │   ├── exportPDF.js      # html2canvas + jsPDF export
    │   ├── exportWord.js     # docx.js Word export
    │   └── n8n.js            # n8n webhook helper
    │
    └── components/
        ├── Header.jsx          # Top bar with logo + download buttons
        ├── Sidebar.jsx         # Section nav (vertical desktop / horizontal mobile)
        ├── FormSection.jsx     # Active section fields + prev/next navigation
        ├── FormField.jsx       # Single field (input / select / textarea)
        ├── PhotoUpload.jsx     # Profile photo upload widget
        ├── TemplateSelector.jsx # Template picker grid
        ├── FontEditor.jsx      # Heading + body font selectors
        ├── BiodataPreview.jsx  # Full biodata render (used in preview + PDF)
        ├── PreviewPanel.jsx    # Right panel / mobile fullscreen overlay
        └── Toast.jsx           # Success / error notification
```

---

## n8n Webhook Setup

1. Open **n8n** → New Workflow → Add a **Webhook** node (POST method)
2. Connect it to any action: Email, Google Sheets, Slack, etc.
3. Copy the webhook URL
4. In `src/utils/n8n.js`, replace line 2:

```js
const N8N_WEBHOOK_URL = "https://your-n8n-instance.com/webhook/your-id";
```

### Payload sent on every download

```json
{
  "event": "biodata_download",
  "downloadType": "pdf",
  "timestamp": "2025-01-01T00:00:00.000Z",
  "template": "Royal Gold",
  "candidateName": "Priya Sharma",
  "candidatePhone": "+91 98765 43210",
  "candidateEmail": "priya@email.com",
  "formData": { "fullName": "...", "dob": "...", ... }
}
```

---

## Required Fields (validation enforced on download)

| Field         | Section         |
|---------------|-----------------|
| Full Name     | Personal Info   |
| Date of Birth | Personal Info   |
| Place of Birth| Personal Info   |
| Height        | Personal Info   |
| Religion      | Religion        |
| Education     | Education       |
| Occupation    | Education       |
| Father's Name | Family Details  |
| Mother's Name | Family Details  |
| Address       | Contact Info    |
| Phone Number  | Contact Info    |

---

## Dependencies

| Package      | Purpose                        |
|-------------|--------------------------------|
| react        | UI framework                   |
| gsap         | Animations (available to use)  |
| html2canvas  | Screenshot preview for PDF     |
| jspdf        | Generate PDF from canvas       |
| docx         | Generate .docx Word file       |
| tailwindcss  | Utility CSS                    |
| vite         | Build tool / dev server        |
