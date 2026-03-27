import { useNavigate } from "react-router-dom";
import logo from "../assets/museum-logo.png";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={card}>

        {/* LOGO */}
        <img src={logo} alt="Museum Logo" style={logoStyle} />

        {/* HEADING */}
        <h2 style={heading}>
          AI-BASED <br />
          MUSEUM ARTEFACT <br />
          INFORMATION SYSTEM
        </h2>

        {/* BUTTONS */}
        <button style={btn} onClick={() => navigate("/login")}>
          Login as User
        </button>

        <button style={btn} onClick={() => navigate("/admin/login")}>
          Login as Admin
        </button>

        <p style={link} onClick={() => navigate("/register")}>
          New User ?
        </p>

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f4e2cf"
};

const card = {
  background: "#f7d6b3",
  padding: "30px 40px",
  borderRadius: "25px",
  textAlign: "center",
  width: "340px"
};

/* ⭐ BIGGER LOGO */
const logoStyle = {
  width: "300px",   // Increase logo size
  marginBottom: "5px" // Reduce gap with heading
};

/* ⭐ LESS SPACE */
const heading = {
  marginBottom: "25px",
  marginTop: "5px",
  fontWeight: "bold"
};

const btn = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "25px",
  border: "none",
  background: "#f4a261",
  cursor: "pointer",
  fontSize: "15px"
};

const link = {
  marginTop: "15px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default Welcome;
