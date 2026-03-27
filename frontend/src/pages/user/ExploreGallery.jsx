import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ExploreGallery() {
  const navigate = useNavigate();

  const [artifacts, setArtifacts] = useState([]);
  const [era, setEra] = useState("");
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");

  const fetchArtifacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/artifacts", {
        params: { era, category, name }
      });

      setArtifacts(res.data);
    } catch (error) {
      console.error("Error loading artifacts");
    }
  };

  useEffect(() => {
    fetchArtifacts();
  }, []);

  return (
    <div style={container}>
      <h2>Explore Museum Gallery</h2>

      {/* FILTER BAR */}
      <div style={filterBar}>
        <input
          placeholder="Search by Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Filter by Era"
          value={era}
          onChange={(e) => setEra(e.target.value)}
        />

        <input
          placeholder="Filter by Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button onClick={fetchArtifacts}>Apply</button>
      </div>

      {/* GALLERY */}
      <div style={grid}>
        {artifacts.map((a) => {
          const imageSrc =
            a.image && a.image.startsWith("http")
              ? a.image
              : `http://localhost:5000${a.image || ""}`;

          return (
            <div
              key={a._id}
              style={card}
              onClick={() => navigate(`/artifact/${a._id}`)}
            >
              {/* SHOW IMAGE ONLY IF PRESENT */}
              {a.image && (
                <img src={imageSrc} alt={a.name} style={img} />
              )}

              <h4>{a.name}</h4>
              <p>{a.era}</p>
              <p>{a.category}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* STYLES */

const container = {
  padding: "30px",
  background: "#f3e1cf",
  minHeight: "100vh"
};

const filterBar = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))",
  gap: "20px"
};

const card = {
  background: "#fff",
  padding: "10px",
  borderRadius: "10px",
  textAlign: "center",
  cursor: "pointer",
  transition: "0.2s"
};

const img = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px"
};

export default ExploreGallery;