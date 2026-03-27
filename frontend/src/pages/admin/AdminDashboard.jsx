import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div style={page}>
      {/* Top Bar */}
      <div style={topBar}>
        <span style={title}>Admin Panel</span>
        <span style={menuIcon} onClick={() => navigate("/admin/menu")}>
          ☰
        </span>
      </div>

      {/* Main Actions */}
      <div style={content}>
        <button style={btn} onClick={() => navigate("/admin/update-artifact")}>
          Update Artifact
        </button>

        <button style={btn} onClick={() => navigate("/admin/add-artifact")}>
          Add Artifact
        </button>

        <button style={btn} onClick={() => navigate("/admin/delete-artifact")}>
          Remove Artifact
        </button>
      </div>
    </div>
  );
}

const page = {
  height: "100vh",
  background: "#f3d8bf"
};

const topBar = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  background: "#eab07a",
  fontSize: "20px"
};

const title = { fontWeight: "bold" };
const menuIcon = { cursor: "pointer", fontSize: "24px" };

const content = {
  marginTop: "40px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "20px"
};

const btn = {
  width: "260px",
  padding: "15px",
  fontSize: "16px",
  borderRadius: "25px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer"
};

export default AdminDashboard;
