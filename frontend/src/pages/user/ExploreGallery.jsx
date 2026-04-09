import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useTranslation } from "react-i18next";

function ExploreGallery() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [artifacts, setArtifacts] = useState([]);
  const [era, setEra] = useState("");
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchArtifacts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/artifacts", {
        params: { era, category, name }
      });
      setArtifacts(res.data);
    } catch (error) {
      console.error("Error loading artifacts", error);
    } finally {
      setLoading(false);
    }
  }, [era, category, name]);

  useEffect(() => {
    fetchArtifacts();
  }, [fetchArtifacts]);

  return (
    <div style={container}>
      <h2 style={title}>{t("Explore Gallery")}</h2>

      <div style={filterBar}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("Name")}
          style={filterInput}
        />

        <input
          value={era}
          onChange={(e) => setEra(e.target.value)}
          placeholder={t("Era")}
          style={filterInput}
        />

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder={t("Category")}
          style={filterInput}
        />

        <button style={applyBtn} onClick={fetchArtifacts}>{t("Apply")}</button>
      </div>

      {loading && <div style={loadingText}>{t("Loading artifacts...")}</div>}

      <div style={grid}>
        {artifacts.map((artifact) => {
          const imageSrc =
            artifact.image && artifact.image.startsWith("http")
              ? artifact.image
              : `http://localhost:5000${artifact.image || ""}`;

          return (
            <div
              key={artifact._id}
              style={{
                ...card,
                border: artifact._id === activeId ? "2px solid #a46b49" : "1px solid #ded1c5",
                transform: artifact._id === activeId ? "scale(1.02)" : "scale(1)"
              }}
              onClick={async () => {
                setActiveId(artifact._id);
                try {
                  await axios.post("http://localhost:5000/api/history", {
                    artifactId: artifact._id,
                    artifactName: artifact.name,
                    action: "view"
                  }, {
                    headers: {
                      Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                  });
                } catch (err) {
                  console.error("Failed to save history", err);
                }
                navigate(`/artifact/${artifact._id}`);
              }}
            >
              {artifact.image && <img src={imageSrc} alt={artifact.name} style={img} />}
              <h4 style={artifactName}>{artifact.name}</h4>
              <p style={metaInfo}>{artifact.era}</p>
              <p style={metaInfo}>{artifact.category}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExploreGallery;

const container = {
  minHeight: "100vh",
  padding: "24px",
  background: "linear-gradient(135deg, #f8ede4 0%, #f3e1cf 100%)"
};

const title = {
  color: "#5b3a29",
  marginBottom: "14px"
};

const filterBar = {
  display: "flex",
  flexWrap: "wrap",
  gap: "12px",
  marginBottom: "22px",
  justifyContent: "center"
};

const filterInput = {
  minWidth: "160px",
  border: "1px solid #d3bba5",
  borderRadius: "12px",
  padding: "10px",
  flex: "1"
};

const applyBtn = {
  border: "none",
  borderRadius: "14px",
  background: "#eab07a",
  padding: "10px 18px",
  color: "#5b3a29",
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const loadingText = {
  textAlign: "center",
  color: "#6a513f",
  marginBottom: "14px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "16px"
};

const card = {
  background: "#fff",
  borderRadius: "16px",
  overflow: "hidden",
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
  transition: "transform 0.2s ease, border 0.2s ease"
};

const img = {
  width: "100%",
  height: "170px",
  objectFit: "cover"
};

const artifactName = {
  margin: "10px 12px 2px",
  fontSize: "1rem",
  color: "#4f3423"
};

const metaInfo = {
  margin: "0 12px 6px",
  color: "#7a6049",
  fontSize: "0.9rem"
};
