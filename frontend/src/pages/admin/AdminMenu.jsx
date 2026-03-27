import { useNavigate } from "react-router-dom";

function AdminMenu() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  return (
    <div style={page}>
      {/* Top Bar */}
      <div style={topBar}>
        <span onClick={() => navigate(-1)}>☰</span>
      </div>

      {/* Menu Buttons */}
      <div style={menu}>
        <MenuBtn
          text="View All Users"
          onClick={() => navigate("/admin/view-users")}
        />

        <MenuBtn
          text="View All Artifacts"
          onClick={() => navigate("/admin/view-artifacts")}
        />

        {/* ✅ NEW FILTER & SEARCH OPTION */}
        <MenuBtn
          text="Filter & Search Artifacts"
          onClick={() => navigate("/admin/filter-artifacts")}
        />

        <MenuBtn
          text="Block User"
          onClick={() => navigate("/admin/block-user")}
        />

        <MenuBtn
          text="Most Searched Artifacts"
          onClick={() => navigate("/admin/most-searched")}
        />

        <MenuBtn
          text="User Feedback & Ratings"
          onClick={() => navigate("/admin/feedback")}
        />

        <MenuBtn
          text="Monthly Visitor Summary"
          onClick={() => navigate("/admin/visitor-summary")}
        />

        <MenuBtn
          text="Museum Layout"
          onClick={() => navigate("/admin/museum-layout")}
        />

        <button style={logoutBtn} onClick={logout}>
          Log Out
        </button>
      </div>
    </div>
  );
}

/* ================= COMPONENT ================= */

const MenuBtn = ({ text, onClick }) => (
  <button style={btn} onClick={onClick}>
    {text}
  </button>
);

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "#f3d8bf"
};

const topBar = {
  padding: "15px",
  background: "#eab07a",
  fontSize: "22px",
  cursor: "pointer"
};

const menu = {
  marginTop: "25px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "12px"
};

const btn = {
  width: "280px",
  padding: "14px",
  borderRadius: "25px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer",
  fontSize: "15px"
};

const logoutBtn = {
  marginTop: "25px",
  width: "200px",
  padding: "14px",
  borderRadius: "25px",
  background: "#d88c5a",
  border: "none",
  cursor: "pointer",
  fontSize: "15px"
};

export default AdminMenu;
