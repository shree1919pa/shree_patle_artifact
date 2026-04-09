import { useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";
import { useTranslation } from "react-i18next";

function SearchByName() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [originalResult, setOriginalResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { t } = useTranslation();

  const handleSearch = async () => {
    if (!name.trim()) {
      setError(t("Please enter artifact name"));
      return;
    }

    setError("");
    setBusy(true);
    setResult(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/artifacts/search`, {
        params: { name }
      });
      setResult(res.data);
      setOriginalResult(res.data);

      // Save to history
      await axios.post("http://localhost:5000/api/history", {
        artifactId: res.data._id,
        artifactName: res.data.name,
        action: "search"
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
    } catch (err) {
      if (err.response?.status === 404) {
        setError(t("Artifact not found"));
      } else {
        setError(t("Search failed"));
      }
    } finally {
      setBusy(false);
    }
  };

  const [language, setLanguage] = useState("en-US");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const translateResult = async (langName, langCode) => {
    if (!originalResult) return;
    setLanguage(langCode);

    if (langName === "English") {
      setResult(originalResult);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/artifacts/translate", {
        text: originalResult.description,
        language: langName
      });
      setResult({ ...originalResult, description: res.data.translated });
    } catch {
      setError(t("Translation failed"));
    }
  };

  const toggleVoice = () => {
    if (!result) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const text = `${result.name}. ${t("Category")}: ${result.category}. ${t("Era")}: ${result.era}. ${result.description}`;
    const synth = new SpeechSynthesisUtterance(text);
    synth.lang = language;
    synth.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(synth);
    setIsSpeaking(true);
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={container}>
      <div style={transientBar}>
        <button style={hamburger} onClick={() => setSidebarOpen(true)}>☰</button>
        <h2 style={pageTitle}>{t("Search Artifact by Name")}</h2>
      </div>

      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      <div style={searchCard}>
        <input
          style={input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("Type artefact name...")}
        />
        <button style={searchBtn} onClick={handleSearch} disabled={busy}>
          {busy ? t("Searching...") : t("Search")}
        </button>
      </div>

      {error && <div style={errorText}>{error}</div>}

      {result && result.name && (
        <div style={resultContainer}>
          {result.image && (
            <img
              src={result.image.startsWith("http") ? result.image : `http://localhost:5000${result.image}`}
              alt={result.name}
              style={resultImage}
            />
          )}
          <div style={resultDetails}>
            <h3>{result.name}</h3>
            <span style={badge}>AI TAG</span>
            <p><strong>{t("Category")}:</strong> {result.category}</p>
            <p><strong>{t("Era")}:</strong> {result.era}</p>
            <p>{result.description}</p>
            <div style={actionRow}>
              <button style={translationBtn} onClick={() => translateResult("English", "en-US")}>{t("English")}</button>
              <button style={translationBtn} onClick={() => translateResult("French", "fr-FR")}>{t("French")}</button>
              <button style={translationBtn} onClick={() => translateResult("Spanish", "es-ES")}>{t("Spanish")}</button>
              <button style={translationBtn} onClick={() => translateResult("Hindi", "hi-IN")}>{t("Hindi")}</button>
              <button style={voiceBtn} onClick={toggleVoice}>{isSpeaking ? t("Stop Voice") : t("Voice Read")}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchByName;

const container = {
  minHeight: "100vh",
  padding: "24px",
  background: "linear-gradient(135deg, #f8ede4 0%, #f3e1cf 100%)"
};

const transientBar = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "20px"
};

const pageTitle = {
  margin: 0,
  color: "#5b3a29"
};

const hamburger = {
  border: "none",
  background: "#eab07a",
  borderRadius: "12px",
  color: "#fff",
  fontSize: "1.2rem",
  padding: "10px 12px",
  cursor: "pointer"
};

const searchCard = {
  maxWidth: "720px",
  margin: "0 auto 20px",
  display: "flex",
  gap: "10px",
  background: "#fff",
  borderRadius: "16px",
  padding: "16px",
  boxShadow: "0 10px 30px rgba(82, 46, 16, 0.12)"
};

const input = {
  flex: 1,
  padding: "12px 14px",
  border: "1px solid #d8bda8",
  borderRadius: "14px",
  fontSize: "1rem"
};

const searchBtn = {
  border: "none",
  borderRadius: "14px",
  padding: "12px 18px",
  color: "#fff",
  background: "#eab07a",
  cursor: "pointer",
  boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
  fontWeight: "600"
};

const errorText = {
  color: "#a32f26",
  margin: "10px auto",
  maxWidth: "720px"
};

const resultContainer = {
  maxWidth: "900px",
  margin: "0 auto",
  background: "#fff",
  borderRadius: "18px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  display: "flex",
  overflow: "hidden",
  transition: "transform 0.25s ease",
  transform: "translateY(0)",
  animation: "fadeIn 0.35s ease-in"
};

const resultImage = {
  width: "320px",
  height: "320px",
  objectFit: "cover",
  borderRadius: "0 18px 18px 0"
};

const resultDetails = {
  padding: "22px",
  textAlign: "left"
};

const badge = {
  display: "inline-block",
  background: "#eab07a",
  color: "#5b3a29",
  borderRadius: "999px",
  padding: "6px 12px",
  fontSize: "0.75rem",
  fontWeight: 700,
  marginTop: "0.6rem"
};

const actionRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginTop: "14px"
};

const translationBtn = {
  border: "1px solid #d8bda8",
  borderRadius: "12px",
  background: "#fff",
  padding: "8px 10px",
  cursor: "pointer"
};

const voiceBtn = {
  ...translationBtn,
  background: "#eab07a",
  color: "#5b3a29",
  border: "none"
};
