import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddArtifact() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [era, setEra] = useState("");
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!name || !description || !category || !era) {
      setError("All fields are required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("era", era);
      if (image) formData.append("image", image);

      await axios.post(
        "http://localhost:5000/api/artifacts/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`
          }
        }
      );

      setMessage("Artifact added successfully");

      // Clear form
      setName("");
      setDescription("");
      setCategory("");
      setEra("");
      setImage(null);

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 1500);

    } catch (err) {
      setError("Failed to add artifact");
    }
  };

  return (
    <div style={container}>
      <form onSubmit={handleSubmit} style={form}>
        <h2>Add New Artifact</h2>

        <input
          style={input}
          type="text"
          placeholder="Artifact Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          style={textarea}
          placeholder="Artifact Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          style={input}
          type="text"
          placeholder="Category (e.g. Sculpture, Painting)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          style={input}
          type="text"
          placeholder="Era (e.g. Maurya Period)"
          value={era}
          onChange={(e) => setEra(e.target.value)}
        />

        <input
          style={fileInput}
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button style={btn}>Add Artifact</button>

        {message && <p style={success}>{message}</p>}
        {error && <p style={errorText}>{error}</p>}
      </form>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  background: "#f3e1cf",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const form = {
  width: "400px",
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const textarea = {
  width: "100%",
  padding: "12px",
  height: "90px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const fileInput = {
  marginBottom: "15px"
};

const btn = {
  padding: "12px 30px",
  borderRadius: "20px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer",
  fontSize: "16px"
};

const success = {
  color: "green",
  marginTop: "10px"
};

const errorText = {
  color: "red",
  marginTop: "10px"
};

export default AddArtifact;
