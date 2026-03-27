import { useEffect, useState } from "react";
import axios from "axios";

function UpdateArtifact() {
  const [artifacts, setArtifacts] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [era, setEra] = useState("");
  const [image, setImage] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  /* ======================
     LOAD ALL ARTIFACTS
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
     SEARCH ARTIFACT (KEYBOARD)
  ====================== */
  const handleSearch = (value) => {
    setSearchTerm(value);
    setMessage("");
    setError("");

    if (!value) {
      setFiltered([]);
      return;
    }

    const results = artifacts.filter((a) =>
      a.name.toLowerCase().includes(value.toLowerCase())
    );

    setFiltered(results.slice(0, 8));
  };

  /* ======================
     SELECT ARTIFACT
  ====================== */
  const handleSelect = (artifact) => {
    setSelectedId(artifact._id);
    setSearchTerm(artifact.name);
    setFiltered([]);

    setName(artifact.name);
    setDescription(artifact.description);
    setCategory(artifact.category);
    setEra(artifact.era);
    setImage(null);
  };

  /* ======================
     UPDATE ARTIFACT
  ====================== */
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedId) {
      setError("Please select an artifact");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("era", era);
      if (image) formData.append("image", image);

      await axios.put(
        `http://localhost:5000/api/artifacts/${selectedId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`
          }
        }
      );

      setMessage("Artifact updated successfully");
      fetchArtifacts();

    } catch (err) {
      setError("Failed to update artifact");
    }
  };

  return (
    <div style={container}>
      <form style={form} onSubmit={handleUpdate}>
        <h2>✏️ Update Artifact</h2>

        {/* SEARCHABLE INPUT */}
        <div style={{ position: "relative", marginBottom: "15px" }}>
          <input
            style={input}
            type="text"
            placeholder="Search or type artifact name"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
          />

          {filtered.length > 0 && (
            <div style={dropdown}>
              {filtered.map((a) => (
                <div
                  key={a._id}
                  style={dropdownItem}
                  onClick={() => handleSelect(a)}
                >
                  {a.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* EDIT FIELDS */}
        <input
          style={input}
          type="text"
          placeholder="Artifact Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          style={textarea}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          style={input}
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          style={input}
          type="text"
          placeholder="Era"
          value={era}
          onChange={(e) => setEra(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button style={btn}>Update Artifact</button>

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
  width: "420px",
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const textarea = {
  width: "100%",
  height: "90px",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const dropdown = {
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
  background: "#fff",
  border: "1px solid #ddd",
  borderRadius: "8px",
  maxHeight: "200px",
  overflowY: "auto",
  zIndex: 10
};

const dropdownItem = {
  padding: "10px",
  cursor: "pointer",
  borderBottom: "1px solid #eee"
};

const btn = {
  padding: "12px 30px",
  borderRadius: "20px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer",
  fontSize: "16px",
  marginTop: "10px"
};

const success = {
  color: "green",
  marginTop: "10px"
};

const errorText = {
  color: "red",
  marginTop: "10px"
};

export default UpdateArtifact;