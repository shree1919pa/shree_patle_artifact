import { useEffect, useState } from "react";
import axios from "axios";

function MostSearched() {
  const [artifacts, setArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTop = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/artifacts/top-searched"
        );
        console.log("Frontend data:", res.data); // 🔍 DEBUG
        setArtifacts(res.data);
      } catch (err) {
        console.error("Fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTop();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>🔥 Top 5 Most Searched Artifacts</h2>

      {loading && <p>Loading...</p>}

      {!loading && artifacts.length === 0 && (
        <p>No search data available yet.</p>
      )}

      {artifacts.map((item, index) => (
        <div
          key={item._id}
          style={{
            background: "#fff",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "10px"
          }}
        >
          <h3>
            {index + 1}. {item.name}
          </h3>
          <p>Search Count: {item.searchCount}</p>
        </div>
      ))}
    </div>
  );
}

export default MostSearched;
