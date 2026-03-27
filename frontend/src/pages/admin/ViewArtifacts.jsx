import { useEffect, useState } from "react";
import axios from "axios";

function ViewArtifacts() {
  const [artifacts, setArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2 style={title}>📜 All Museum Artifacts</h2>

      {loading && <p>Loading artifacts...</p>}
      {error && <p style={errorText}>{error}</p>}

      <div style={grid}>
        {artifacts.map((artifact) => (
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
            <p style={desc}>{artifact.description}</p>
          </div>
        ))}
      </div>

      {!loading && artifacts.length === 0 && (
        <p>No artifacts found</p>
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
  marginBottom: "30px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "20px"
};

const card = {
  background: "#fff",
  borderRadius: "12px",
  padding: "15px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const image = {
  width: "100%",
  height: "180px",
  objectFit: "cover",
  borderRadius: "10px",
  marginBottom: "10px"
};

const desc = {
  fontSize: "14px",
  marginTop: "5px"
};

const errorText = {
  color: "red",
  textAlign: "center"
};

export default ViewArtifacts;
