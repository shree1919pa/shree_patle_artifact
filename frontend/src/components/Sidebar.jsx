import { useNavigate } from "react-router-dom";

function Sidebar({ isOpen, closeSidebar }) {

  const navigate = useNavigate();

  return (
    <div
      style={{
        ...sidebar,
        left: isOpen ? "0" : "-260px"
      }}
    >

      <h2 style={heading}>Menu</h2>

      {/* SEARCH HISTORY */}
      <button
        style={menuBtn}
        onClick={() => {
          navigate("/history");
          closeSidebar();
        }}
      >
        🕒 Search History (3 Months)
      </button>

      {/* PROFILE PAGE */}
      <button
        style={menuBtn}
        onClick={() => {
          navigate("/profile");
          closeSidebar();
        }}
      >
        👤 Profile
      </button>

      {/* SETTINGS */}
      <button
        style={menuBtn}
        onClick={() => {
          navigate("/settings");
          closeSidebar();
        }}
      >
        ⚙ Settings
      </button>

      {/* NOTIFICATIONS */}
      <button
        style={menuBtn}
        onClick={() => {
          navigate("/notifications");
          closeSidebar();
        }}
      >
        🔔 Notifications
      </button>

      {/* CLOSE BUTTON */}
      <button style={closeBtn} onClick={closeSidebar}>
        Close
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
  width: "260px",
  height: "100%",
  background: "#eab07a",
  padding: "20px",
  transition: "0.3s",
  zIndex: 1000,
  boxShadow: "2px 0 10px rgba(0,0,0,0.2)"
};

const heading = {
  marginBottom: "20px"
};

const menuBtn = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "20px",
  border: "none",
  cursor: "pointer",
  background: "#fff"
};

const closeBtn = {
  ...menuBtn,
  background: "#444",
  color: "#fff",
  marginTop: "20px"
};