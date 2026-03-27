import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../../components/Sidebar";

function Home() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={container}>

      {/* ✅ HAMBURGER BUTTON */}
      <div style={hamburger} onClick={() => setSidebarOpen(true)}>
        ☰
      </div>

      {/* ✅ SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <h1 style={title}>
        AI-Based Museum Artefact Information System
      </h1>

      <button style={btn} onClick={() => navigate("/ai-search")}>
        📷 Search by Photo
      </button>

      <button style={btn} onClick={() => navigate("/search-name")}>
        🔍 Search by Name
      </button>

      <button style={btn} onClick={() => navigate("/explore-gallery")}>
        🖼️ Explore Gallery
      </button>

      <br /><br />

      <button
        style={logoutBtn}
        onClick={() => {
          localStorage.clear();
          navigate("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;


/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  background: "#f3e1cf",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "20px"
};

const title = {
  marginBottom: "30px",
  textAlign: "center"
};

const hamburger = {
  position: "absolute",
  top: "20px",
  left: "20px",
  fontSize: "28px",
  cursor: "pointer"
};

const btn = {
  width: "260px",
  padding: "14px",
  borderRadius: "30px",
  border: "none",
  background: "#eab07a",
  fontSize: "16px",
  cursor: "pointer"
};

const logoutBtn = {
  ...btn,
  background: "#444",
  color: "#fff"
};
