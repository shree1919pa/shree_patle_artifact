import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { useTranslation } from "react-i18next";

function Home() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main style={container}>
      <div style={navBar}>
        <div style={hamburger} onClick={() => setSidebarOpen(true)}>
          ☰
        </div>
        <h1 style={headerText}>{t("AI Museum Artifact Hub")}</h1>
      </div>

      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      <section style={cardGrid}>
        <button style={bigBtn} onClick={() => navigate("/search-name")}>🔍 {t("Search by Name")}</button>
        <button style={bigBtn} onClick={() => navigate("/ai-search")}>📷 {t("Search by Image")}</button>
        <button style={bigBtn} onClick={() => navigate("/explore-gallery")}>🖼️ {t("Explore Gallery")}</button>
      </section>

      <button
        style={logoutBtn}
        onClick={() => {
          localStorage.clear();
          navigate("/");
        }}
      >
        Logout
      </button>
    </main>
  );
}

export default Home;

const container = {
  minHeight: "100vh",
  padding: "24px",
  background: "linear-gradient(135deg, #f5e8dc 0%, #f3e1cf 100%)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "24px"
};

const navBar = {
  alignSelf: "stretch",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 12px"
};

const headerText = {
  fontSize: "clamp(1.3rem, 2vw, 2rem)",
  color: "#5b3a29",
  textAlign: "center",
  margin: 0
};

const hamburger = {
  fontSize: "1.7rem",
  cursor: "pointer",
  color: "#5b3a29",
  padding: "8px 10px",
  borderRadius: "10px",
  transition: "0.2s"
};

const cardGrid = {
  width: "100%",
  maxWidth: "680px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "18px",
  marginTop: "18px"
};

const bigBtn = {
  borderRadius: "28px",
  border: "none",
  background: "#eab07a",
  color: "#4e3624",
  fontSize: "1rem",
  fontWeight: 700,
  padding: "16px 20px",
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(0,0,0,0.14)",
  transition: "transform 0.2s ease, background-color 0.2s ease",
  whiteSpace: "nowrap"
};

const logoutBtn = {
  ...bigBtn,
  background: "#5b3a29",
  color: "#fff",
  width: "180px",
  alignSelf: "center"
};

