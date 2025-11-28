export default function Button({ text, variant = "primary", size = "md", onClick }) {
  const styles = {
    primary: { background: "#007bff", color: "#fff" },
    success: { background: "#28a745", color: "#fff" },
    danger: { background: "#dc3545", color: "#fff" },
    outline: { background: "#fff", color: "#333", border: "2px solid #333" }
  };

  const sizes = {
    sm: { padding: "6px 14px", fontSize: "14px" },
    md: { padding: "10px 20px", fontSize: "16px" },
    lg: { padding: "14px 28px", fontSize: "18px" }
  };

  return (
    <button
      onClick={onClick}
      style={{
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "600",
        ...styles[variant],
        ...sizes[size]
      }}
    >
      {text}
    </button>
  );
}
