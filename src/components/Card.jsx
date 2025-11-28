export default function Card({ title, content, variant = "light" }) {
  const variants = {
    light: { background: "#ffffff", color: "#000" },
    soft: { background: "#f8f9fa", color: "#000" },
    warm: { background: "#ffe4b5", color: "#000" },
    dark: { background: "#333", color: "#fff" }
  };

  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "12px",
        width: "350px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        ...variants[variant]
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>
      <p>{content}</p>
    </div>
  );
}
