import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password
      });

      setMsg("Registration successful");
      setTimeout(() => navigate("/login"), 1500);
    } catch {
      setMsg("Registration failed");
    }
  };

  return (
    <div style={container}>
      <h2>User Registration</h2>

      <form onSubmit={handleRegister}>
        <input style={input} placeholder="Name" onChange={e => setName(e.target.value)} />
        <input style={input} placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input style={input} type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button style={btn}>Register</button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}

const container = { padding: "40px", textAlign: "center" };
const input = { display: "block", margin: "10px auto", padding: "8px" };
const btn = { padding: "10px 20px" };

export default Register;
