import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

function SearchHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:5000/api/history", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
        setHistory(res.data);
      } catch (err) {
        console.error("Failed to fetch history", err);
        setError(t("Failed to load history."));
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <div style={loadingContainer}>{t("Loading history...")}</div>;
  if (error) return <div style={errorContainer}>{error}</div>;

  return (
    <div style={container}>
      <h2 style={title}>🕒 {t("Search History")}</h2>

      {history.length === 0 && (
        <p style={noHistory}>{t("No history found. Start searching artifacts!")}</p>
      )}

      <div style={historyList}>
        {history.map((item, index) => (
          <div key={index} style={card}>
            <div style={cardHeader}>
              <h4 style={artifactName}>{item.artifactName}</h4>
              <span style={actionBadge}>{item.action}</span>
            </div>
            <p style={timestamp}>
              {new Date(item.searchedAt || item.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchHistory;

const container = {
  minHeight: "100vh",
  padding: "24px",
  background: "linear-gradient(135deg, #f8ede4 0%, #f3e1cf 100%)"
};

const title = {
  color: "#5b3a29",
  marginBottom: "20px"
};

const loadingContainer = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3e1cf",
  color: "#5b3a29",
  fontWeight: 700
};

const errorContainer = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3e1cf",
  color: "#a32f26",
  fontWeight: 700,
  padding: "20px",
  textAlign: "center"
};

const noHistory = {
  textAlign: "center",
  color: "#6a513f",
  fontSize: "1.1rem"
};

const historyList = {
  display: "flex",
  flexDirection: "column",
  gap: "12px"
};

const card = {
  background: "#fff",
  padding: "16px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
  border: "1px solid #e6d3bf"
};

const cardHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "8px"
};

const artifactName = {
  margin: 0,
  color: "#4f3423"
};

const actionBadge = {
  background: "#eab07a",
  color: "#5b3a29",
  padding: "4px 8px",
  borderRadius: "12px",
  fontSize: "0.8rem",
  fontWeight: 700,
  textTransform: "capitalize"
};

const timestamp = {
  margin: 0,
  color: "#7a6049",
  fontSize: "0.9rem"
};