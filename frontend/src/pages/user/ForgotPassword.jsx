import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setResetLink("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );

      setMessage(res.data.message);
      setResetLink(res.data.resetLink); // ✅ IMPORTANT

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={container}>
      <form onSubmit={handleSubmit} style={form}>

        <input
          style={input}
          type="email"
          placeholder="Enter registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button style={btn}>Send Reset Link</button>

        {message && <p style={success}>{message}</p>}

        {/* ✅ SHOW RESET LINK */}
        {resetLink && (
          <p style={{ marginTop: "15px" }}>
            <a href={resetLink} style={link}>
              Click here to reset password
            </a>
          </p>
        )}

        {error && <p style={errorText}>{error}</p>}

        <Link to="/login" style={back}>
          Back to Login
        </Link>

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

const link = {
  color: "black",
  fontWeight: "bold",
  textDecoration: "underline"
};

const back = {
  display: "block",
  marginTop: "15px",
  color: "black",
  textDecoration: "none",
  fontStyle: "italic"
};

export default ForgotPassword;
