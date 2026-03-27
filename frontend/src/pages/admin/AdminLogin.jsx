import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        { email, password }
      );

      // Save admin token
      localStorage.setItem("adminToken", res.data.token);

      // Redirect to dashboard
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError("Invalid admin email or password");
    }
  };

  return (
    <div style={container}>
      <h2>Admin Login</h2>

      <form onSubmit={handleAdminLogin}>
        <input
          style={input}
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          style={input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button style={button}>Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

const container = {
  padding: "50px",
  textAlign: "center"
};

const input = {
  display: "block",
  margin: "12px auto",
  padding: "10px",
  width: "260px"
};

const button = {
  padding: "10px 24px",
  cursor: "pointer"
};

export default AdminLogin;
