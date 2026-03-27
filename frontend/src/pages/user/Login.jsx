import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // Save user token
      localStorage.setItem("token", res.data.token);

      navigate("/home");
    } catch (err) {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div style={container}>
      <form onSubmit={handleLogin} style={form}>
        <h2 style={title}>User Login</h2>

        <input
          style={input}
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          style={input}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button style={loginBtn} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <Link to="/forgot-password" style={forgot}>
          forgot password?
        </Link>

        {error && <p style={errorText}>{error}</p>}

        <p style={registerText}>
          New user? <Link to="/register">Create account</Link>
        </p>
      </form>
    </div>
  );
}

/* =======================
   STYLES
======================= */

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

const title = {
  marginBottom: "20px"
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

const loginBtn = {
  padding: "12px 40px",
  borderRadius: "25px",
  border: "none",
  background: "#eab07a",
  fontSize: "16px",
  cursor: "pointer"
};

const forgot = {
  display: "block",
  marginTop: "12px",
  fontStyle: "italic",
  color: "black",
  textDecoration: "none"
};

const registerText = {
  marginTop: "15px",
  fontSize: "14px"
};

const errorText = {
  color: "red",
  marginTop: "10px"
};

export default Login;
