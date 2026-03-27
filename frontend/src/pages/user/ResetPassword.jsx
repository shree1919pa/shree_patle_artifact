import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const { token } = useParams(); // ✅ VERY IMPORTANT
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await axios.post(
        `http://localhost:5000/api/auth/reset-password/${token}`,
        { password }
      );

      setMessage(res.data.message);

      // Redirect after success
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired token");
    }
  };

  return (
    <div style={container}>
      <form onSubmit={handleReset} style={form}>
        <h2>Reset Password</h2>

        <input
          style={input}
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button style={btn}>Reset Password</button>

        {message && <p style={success}>{message}</p>}
        {error && <p style={errorText}>{error}</p>}
      </form>
    </div>
  );
}

/* ---------- STYLES ---------- */

const container = {
  minHeight: "100vh",
  background: "#f3e1cf",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const form = {
  width: "320px",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "14px",
  marginBottom: "18px",
  borderRadius: "30px",
  border: "none",
  background: "#eab07a",
  fontSize: "16px",
  textAlign: "center"
};

const btn = {
  padding: "12px 30px",
  borderRadius: "25px",
  border: "none",
  background: "#eab07a",
  fontSize: "16px",
  cursor: "pointer"
};

const success = {
  marginTop: "10px",
  color: "green"
};

const errorText = {
  marginTop: "10px",
  color: "red"
};

export default ResetPassword;
