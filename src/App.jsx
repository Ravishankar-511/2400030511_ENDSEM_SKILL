import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ background: "#f2f2f2", minHeight: "100vh" }}>
        <nav
          style={{
            width: "100%",
            padding: "20px 0",
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            background: "#ffffff",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
          }}
        >
          <NavLink to="/page1" style={{ fontSize: "20px", fontWeight: "600", textDecoration: "none", color: "#333" }}>
            Page 1
          </NavLink>

          <NavLink to="/page2" style={{ fontSize: "20px", fontWeight: "600", textDecoration: "none", color: "#333" }}>
            Page 2
          </NavLink>
        </nav>

        <Routes>
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
