import { useState } from "react";
import axios from "axios";

function SearchByName() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [originalResult, setOriginalResult] = useState(null);
  const [error, setError] = useState("");

  const [menuOpen, setMenuOpen] = useState(false);
  const [showLang, setShowLang] = useState(false);

  const [language, setLanguage] = useState("en-US");
  const [isSpeaking, setIsSpeaking] = useState(false);

  /* ======================
     SEARCH
  ====================== */
  const handleSearch = async () => {
    try {
      setError("");
      setResult(null);

      if (!name.trim()) {
        setError("Please enter artifact name");
        return;
      }

      const res = await axios.get(
        `http://localhost:5000/api/artifacts/search?name=${name}`
      );

      setResult(res.data);
      setOriginalResult(res.data); // save original

    } catch (err) {
      setError("Artifact not found");
    }
  };

  /* ======================
     🌐 TRANSLATION
  ====================== */
  const translateResult = async (langName, langCode) => {
    if (!originalResult) return;

    setLanguage(langCode);

    if (langName === "English") {
      setResult(originalResult);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/artifacts/translate",
        {
          text: originalResult.description,
          language: langName
        }
      );

      setResult({
        ...originalResult,
        description: res.data.translated
      });

    } catch (err) {
      console.log("Translation failed");
    }
  };

  /* ======================
     🎤 VOICE
  ====================== */
  const toggleVoice = () => {
    if (!result) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const text = `
        ${result.name}.
        Category: ${result.category}.
        Era: ${result.era}.
        ${result.description}
      `;

      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = language;

      speech.onend = () => setIsSpeaking(false);

      window.speechSynthesis.speak(speech);
      setIsSpeaking(true);
    }
  };

  return (
    <div style={container}>

      {/* ☰ MENU */}
      <div style={menuIcon} onClick={() => setMenuOpen(true)}>
        ☰
      </div>

      {/* SIDEBAR */}
      <div style={{
        ...sidebar,
        right: menuOpen ? "0" : "-260px"
      }}>
        <h3>Settings</h3>

        {/* 🌐 LANGUAGE */}
        <button
          style={menuBtn}
          onClick={() => setShowLang(!showLang)}
        >
          🌐 Language
        </button>

        {showLang && (
          <div style={langBox}>

            <button
              style={langBtn}
              onClick={() => translateResult("English", "en-US")}
            >
              🇺🇸 English
            </button>

            <button
              style={langBtn}
              onClick={() => translateResult("Hindi", "hi-IN")}
            >
              🇮🇳 Hindi
            </button>

            <button
              style={langBtn}
              onClick={() => translateResult("Marathi", "mr-IN")}
            >
              🇮🇳 Marathi
            </button>

          </div>
        )}

        {/* 🎤 VOICE */}
        <button
          style={menuBtn}
          onClick={() => {
            toggleVoice();
            setMenuOpen(false);
          }}
        >
          {isSpeaking ? "⛔ Stop Voice" : "🎤 Start Voice"}
        </button>

        {/* HELP */}
        <button style={menuBtn}>❓ Help</button>

        {/* CLOSE */}
        <button style={closeBtn} onClick={() => setMenuOpen(false)}>
          Close
        </button>
      </div>

      <h2>🔍 Search Artifact by Name</h2>

      {/* SEARCH BOX */}
      <div style={searchBox}>
        <input
          style={input}
          type="text"
          placeholder="Enter artifact name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button style={btn} onClick={handleSearch}>
          Search
        </button>
      </div>

      {error && <p style={errorText}>{error}</p>}

      {/* RESULT */}
      {result && result.name && (
        <div style={resultContainer}>

          {/* IMAGE */}
          {result.image && (
            <img
              src={`http://localhost:5000${result.image}`}
              alt={result.name}
              style={resultImage}
            />
          )}

          {/* DETAILS */}
          <div style={resultDetails}>
            <h2>{result.name}</h2>

            <p><b>Category:</b> {result.category}</p>
            <p><b>Era:</b> {result.era}</p>

            <p>{result.description}</p>

            {result.aiGenerated && (
              <p style={{ color: "green" }}>
                🤖 AI Generated Information
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchByName;

//////////////////////////////////////////////////
// STYLES
//////////////////////////////////////////////////

const container = {
  padding: "40px",
  background: "#f3e1cf",
  minHeight: "100vh",
  textAlign: "center"
};

const menuIcon = {
  position: "absolute",
  top: "20px",
  right: "20px",
  fontSize: "28px",
  cursor: "pointer"
};

const sidebar = {
  position: "fixed",
  top: 0,
  right: 0,
  width: "260px",
  height: "100%",
  background: "#eab07a",
  padding: "20px",
  transition: "0.3s",
  zIndex: 1000
};

const menuBtn = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "20px",
  border: "none",
  background: "#fff",
  cursor: "pointer"
};

const closeBtn = {
  ...menuBtn,
  background: "#444",
  color: "#fff"
};

const langBox = {
  marginBottom: "10px"
};

const langBtn = {
  width: "100%",
  padding: "10px",
  marginBottom: "5px",
  borderRadius: "10px",
  border: "none",
  background: "#fff",
  cursor: "pointer"
};

const searchBox = {
  marginTop: "20px"
};

const input = {
  padding: "12px",
  width: "250px",
  marginRight: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const btn = {
  padding: "12px 20px",
  borderRadius: "20px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer"
};

const errorText = {
  color: "red",
  marginTop: "10px"
};

const resultContainer = {
  display: "flex",
  gap: "30px",
  marginTop: "30px",
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  maxWidth: "900px",
  marginInline: "auto",
  alignItems: "center"
};

const resultImage = {
  width: "250px",
  height: "250px",
  objectFit: "cover",
  borderRadius: "10px"
};

const resultDetails = {
  textAlign: "left",
  flex: 1
};