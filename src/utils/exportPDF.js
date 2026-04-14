import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

// A4 at 96 dpi → px  (1 inch = 96 px, A4 = 8.27 × 11.69 in)
const A4_W_PX = 794;   // 210 mm
const A4_H_PX = 1123;  // 297 mm
const A4_W_MM = 210;
const A4_H_MM = 297;

/**
 * Clones #biodata-preview into a hidden A4-sized container,
 * captures it with html2canvas, and saves as a single-page A4 PDF.
 *
 * @param {string} fullName - file name prefix
 * @param {string} bgColor  - template background colour
 */
export async function exportPDF(fullName, bgColor) {
  const source = document.getElementById("biodata-preview");
  if (!source) throw new Error("Preview element not found");

  // ── 1. Create a fixed-size A4 container off-screen ──────────────────────
  const wrapper = document.createElement("div");
  Object.assign(wrapper.style, {
    position:   "fixed",
    top:        "-9999px",
    left:       "-9999px",
    width:      `${A4_W_PX}px`,
    height:     `${A4_H_PX}px`,
    overflow:   "hidden",
    background: bgColor,
    zIndex:     "-1",
  });

  // Clone the preview and scale it to fill the A4 container
  const clone = source.cloneNode(true);
  clone.id = "biodata-pdf-clone";

  const srcH   = source.scrollHeight;
  const scale  = A4_H_PX / srcH;          // scale so full content fills page height
  const clampedScale = Math.min(scale, 1); // never upscale; only shrink

  Object.assign(clone.style, {
    width:          `${A4_W_PX}px`,
    minHeight:      `${A4_H_PX}px`,
    transform:      `scale(${clampedScale})`,
    transformOrigin:"top left",
    // After scale the logical width expands, compensate:
    width:          `${A4_W_PX / clampedScale}px`,
    padding:        "24px 28px",
    boxSizing:      "border-box",
    overflow:       "hidden",
  });

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  // ── 2. Wait for fonts & paint ────────────────────────────────────────────
  await document.fonts.ready;
  await new Promise((r) => setTimeout(r, 700));

  // ── 3. Capture exactly A4 dimensions ────────────────────────────────────
  const canvas = await html2canvas(wrapper, {
    scale:           2,          // 2× for retina sharpness
    useCORS:         true,
    backgroundColor: bgColor,
    logging:         false,
    width:           A4_W_PX,
    height:          A4_H_PX,
    windowWidth:     A4_W_PX,
    windowHeight:    A4_H_PX,
  });

  // ── 4. Clean up clone ────────────────────────────────────────────────────
  document.body.removeChild(wrapper);

  // ── 5. Build single-page A4 PDF ─────────────────────────────────────────
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, A4_W_MM, A4_H_MM);
  pdf.save(`${fullName || "biodata"}_biodata.pdf`);
}
