export default function Input({ placeholder, type, variant = "normal", onChange }) {
  const variants = {
    normal: { border: "2px solid #ccc", background: "#fff", color: "#000" },
    filled: { border: "none", background: "#e9ecef", color: "#000" },
    dark: { border: "2px solid #333", background: "#000", color: "#fff" }
  };

  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      style={{
        padding: "12px",
        width: "300px",
        borderRadius: "8px",
        fontSize: "15px",
        ...variants[variant]
      }}
    />
  );
}
