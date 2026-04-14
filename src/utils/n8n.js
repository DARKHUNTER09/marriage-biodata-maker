/**
 * Sends biodata fields to an n8n webhook on every PDF / Word download.
 *
 * Configuration:
 *   1. Copy .env.example → .env
 *   2. Set VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-id
 *
 * Non-blocking — silently skips when the URL is not set,
 * and only logs a console warning on network failure.
 *
 * @param {object} data - formData object from the form
 */
export async function sendToN8n(data) {
  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
  if (!webhookUrl) return; // silently skip if URL not set

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name:        data.fullName      || "",
        phone:       data.phone        || "",
        email:       data.email        || "",
        dob:         data.dob          || "",
        religion:    data.religion     || "",
        caste:       data.caste        || "",
        occupation:  data.occupation   || "",
        education:   data.education    || "",
        city:        data.workLocation || "",
        submittedAt: new Date().toLocaleString("en-IN"),
      }),
    });
  } catch (e) {
    console.warn("n8n webhook failed (non-blocking):", e);
  }
}
