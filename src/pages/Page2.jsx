import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Page2() {
  const [email, setEmail] = useState("");
  const [finalEmail, setFinalEmail] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
      <Input placeholder="Email" type="email" variant="filled" onChange={(e) => setEmail(e.target.value)} />
      <Button text="Login" variant="success" size="md" onClick={() => setFinalEmail(email)} />
      <Card title="Dashboard" content={finalEmail || "This is Page 2"} variant="warm" />
    </div>
  );
}
