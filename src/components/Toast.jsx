export default function Toast({ toast }) {
  if (!toast) return null;
  const isError = toast.type === "error";
  return (
    <div
      className="toast"
      style={{
        position: "fixed", top: 20, right: 20, zIndex: 9999,
        background: isError ? "#7f1d1d" : "#14532d",
        color:      isError ? "#fca5a5" : "#86efac",
        border:     `1px solid ${isError ? "#991b1b" : "#166534"}`,
        borderRadius: 10, padding: "12px 20px", fontSize: 14,
        boxShadow: "0 4px 24px rgba(0,0,0,0.5)", maxWidth: 340,
      }}
    >
      {toast.msg}
    </div>
  );
}
