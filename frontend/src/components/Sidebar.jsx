import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";

function Sidebar({ isOpen, closeSidebar }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div
      style={{
        ...sidebar,
        left: isOpen ? "0" : "-320px"
      }}
    >
      <h2 style={heading}>{t("Menu")}</h2>

      <button
        style={menuBtn}
        onClick={() => {
          navigate("/profile");
          closeSidebar();
        }}
      >
        👤 {t("Profile")}
      </button>

      <button
        style={menuBtn}
        onClick={() => {
          navigate("/history");
          closeSidebar();
        }}
      >
        🕒 {t("History")}
      </button>

      <div style={section}>
        <p style={sectionLabel}>🌐 {t("Language")}</p>

        <select
          style={select}
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
        >
          <option value="en">🇺🇸 English</option>
          <option value="hi">🇮🇳 हिंदी</option>
          <option value="fr">🇫🇷 Français</option>
          <option value="es">🇪🇸 Español</option>
        </select>
      </div>

      <div style={section}>
        <p style={sectionLabel}>🎤 {t("Voice")}</p>
        <button
          style={menuBtn}
          onClick={() => setVoiceEnabled((state) => !state)}
        >
          {voiceEnabled ? "🛑 " + t("Disable Voice") : "▶️ " + t("Enable Voice")}
        </button>
      </div>

      <button style={closeBtn} onClick={closeSidebar}>
        ✕ {t("Close Menu")}
      </button>
    </div>
  );
}

export default Sidebar;


/* ================= STYLES ================= */

const sidebar = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "320px",
  height: "100%",
  background: "#eab07a",
  padding: "22px",
  transition: "0.35s ease",
  zIndex: 1000,
  boxShadow: "3px 0 16px rgba(0,0,0,0.2)",
  borderTopRightRadius: "18px",
  borderBottomRightRadius: "18px"
};

const heading = {
  marginBottom: "16px",
  fontSize: "1.4rem",
  color: "#5b3a29"
};

const section = {
  marginBottom: "14px"
};

const sectionLabel = {
  fontSize: "0.9rem",
  marginBottom: "8px",
  color: "#4c3321"
};

const select = {
  width: "100%",
  padding: "10px",
  borderRadius: "12px",
  border: "1px solid #d1b59a",
  fontWeight: "500"
};

const menuBtn = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "24px",
  border: "none",
  cursor: "pointer",
  background: "#fff",
  color: "#5b3a29",
  fontWeight: 600,
  boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
  transition: "0.2s"
};

const closeBtn = {
  ...menuBtn,
  marginTop: "8px",
  background: "#5b3a29",
  color: "#fff"
};
