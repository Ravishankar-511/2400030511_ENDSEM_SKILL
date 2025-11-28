import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Page1() {
  const [name, setName] = useState("");
  const [finalName, setFinalName] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
      <Input placeholder="Enter name" type="text" variant="normal" onChange={(e) => setName(e.target.value)} />
      <Button text="Submit" variant="primary" size="md" onClick={() => setFinalName(name)} />
      <Card title="Welcome" content={finalName || "This is Page 1"} variant="soft" />
    </div>
  );
}
