import { useEffect, useState } from "react";
import axios from "axios";

function FilterArtifacts() {
  const [artifacts, setArtifacts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [era, setEra] = useState("");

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
      setFiltered(res.data);
    } catch (err) {
      setError("Failed to load artifacts");
    }
  };

  /* ======================
     FILTER LOGIC
  ====================== */
  useEffect(() => {
    let data = artifacts;

    if (search) {
      data = data.filter(a =>
        a.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      data = data.filter(a =>
        a.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    if (era) {
      data = data.filter(a =>
        a.era.toLowerCase().includes(era.toLowerCase())
      );
    }

    setFiltered(data);
  }, [search, category, era, artifacts]);

  return (
    <div style={container}>
      <h2 style={title}>🔍 Filter & Search Artifacts</h2>

      {/* FILTER CONTROLS */}
      <div style={filters}>
        <input
          style={input}
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          style={input}
          placeholder="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          style={input}
          placeholder="Filter by era"
          value={era}
          onChange={(e) => setEra(e.target.value)}
        />
      </div>

      {error && <p style={errorText}>{error}</p>}

      {/* RESULTS */}
      <div style={grid}>
        {filtered.map((artifact) => (
          <div key={artifact._id} style={card}>
            {artifact.image && (
              <img
                src={`http://localhost:5000${artifact.image}`}
                alt={artifact.name}
                style={image}
              />
            )}
            <h3>{artifact.name}</h3>
            <p><b>Category:</b> {artifact.category}</p>
            <p><b>Era:</b> {artifact.era}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: "center" }}>No artifacts found</p>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  background: "#f3e1cf",
  padding: "30px"
};

const title = {
  textAlign: "center",
  marginBottom: "20px"
};

const filters = {
  display: "flex",
  gap: "15px",
  marginBottom: "25px",
  justifyContent: "center",
  flexWrap: "wrap"
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  width: "220px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: "20px"
};

const card = {
  background: "#fff",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const image = {
  width: "100%",
  height: "160px",
  objectFit: "cover",
  borderRadius: "8px",
  marginBottom: "10px"
};

const errorText = {
  color: "red",
  textAlign: "center"
};

export default FilterArtifacts;
