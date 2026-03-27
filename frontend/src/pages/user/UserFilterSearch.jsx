import { useEffect, useState } from "react";
import axios from "axios";

function UserFilterSearch() {
  const [artifacts, setArtifacts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [era, setEra] = useState("");

  /* ======================
     LOAD ARTIFACTS
  ====================== */
  useEffect(() => {
    fetchArtifacts();
  }, []);

  const fetchArtifacts = async () => {
    const res = await axios.get("http://localhost:5000/api/artifacts");
    setArtifacts(res.data);
    setFiltered(res.data);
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
      {/* FILTER BAR */}
      <div style={filterBar}>
        <input
          style={input}
          placeholder="Search artifact name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          style={input}
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          style={input}
          placeholder="Era"
          value={era}
          onChange={(e) => setEra(e.target.value)}
        />
      </div>

      {/* ARTIFACT LIST */}
      <div style={grid}>
        {filtered.map((a) => (
          <div key={a._id} style={card}>
            {a.image && (
              <img
                src={`http://localhost:5000${a.image}`}
                alt={a.name}
                style={image}
              />
            )}
            <h3>{a.name}</h3>
            <p><b>Category:</b> {a.category}</p>
            <p><b>Era:</b> {a.era}</p>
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
  padding: "20px"
};

const filterBar = {
  display: "flex",
  gap: "12px",
  justifyContent: "center",
  marginBottom: "20px",
  flexWrap: "wrap"
};

const input = {
  padding: "10px",
  borderRadius: "20px",
  border: "1px solid #ccc",
  width: "200px",
  textAlign: "center"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
  gap: "20px"
};

const card = {
  background: "#fff",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
};

const image = {
  width: "100%",
  height: "160px",
  objectFit: "cover",
  borderRadius: "10px",
  marginBottom: "10px"
};

export default UserFilterSearch;
