import { useEffect, useState } from "react";
import axios from "axios";

function DeleteArtifact() {
  const [artifacts, setArtifacts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  /* ======================
     LOAD ARTIFACTS
  ====================== */
  useEffect(() => {
    fetchArtifacts();
  }, []);

  const fetchArtifacts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/artifacts",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`
          }
        }
      );
      setArtifacts(res.data);
    } catch (err) {
      setError("Failed to load artifacts");
    }
  };

  /* ======================
     DELETE ARTIFACT
  ====================== */
  const handleDelete = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedId) {
      setError("Please select an artifact to delete");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this artifact?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/artifacts/${selectedId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`
          }
        }
      );

      setMessage("Artifact deleted successfully");
      setSelectedId("");
      fetchArtifacts();

    } catch (err) {
      setError("Failed to delete artifact");
    }
  };

  return (
    <div style={container}>
      <form style={form} onSubmit={handleDelete}>
        <h2>🗑️ Delete Artifact</h2>

        <select
          style={input}
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          <option value="">Select Artifact</option>
          {artifacts.map((artifact) => (
            <option key={artifact._id} value={artifact._id}>
              {artifact.name}
            </option>
          ))}
        </select>

        <button style={deleteBtn}>Delete Artifact</button>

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
  width: "380px",
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "20px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const deleteBtn = {
  padding: "12px 30px",
  borderRadius: "20px",
  border: "none",
  background: "#e57373",
  color: "#fff",
  cursor: "pointer",
  fontSize: "16px"
};

const success = {
  color: "green",
  marginTop: "12px"
};

const errorText = {
  color: "red",
  marginTop: "12px"
};

export default DeleteArtifact;
