import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import FeedbackForm from "../../components/FeedbackForm";

function ArtifactDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [artifact, setArtifact] = useState(null);
  const [originalArtifact, setOriginalArtifact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("en-US");
  const [isSpeaking, setIsSpeaking] = useState(false);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    const fetchArtifact = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/artifacts/${id}`
        );
        setArtifact(res.data);
        setOriginalArtifact(res.data);
      } catch (err) {
        console.error("Error loading artifact:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArtifact();
  }, [id]);

  /* ================= TRANSLATE ================= */
  const translateResult = async (langName, langCode) => {
    if (!originalArtifact) return;

    setLanguage(langCode);

    if (langName === "English") {
      setArtifact(originalArtifact);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/artifacts/translate",
        {
          text: originalArtifact.description,
          language: langName
        }
      );

      setArtifact({
        ...originalArtifact,
        description: res.data.translated
      });
    } catch (err) {
      console.error("Translation error:", err);
    }
  };

  /* ================= VOICE ================= */
  const toggleVoice = () => {
    if (!artifact) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const text = `${artifact.name}. 
    ${t("Category")}: ${artifact.category}. 
    ${t("Era")}: ${artifact.era}. 
    ${artifact.description}`;

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = language;
    speech.rate = 0.95;

    speech.onend = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

    setIsSpeaking(true);
  };

  /* ================= STATES ================= */
  if (loading) return <p style={loadingText}>Loading...</p>;
  if (!artifact) return <p style={loadingText}>Artifact not found</p>;

  const imageSrc =
    artifact.image && artifact.image.startsWith("http")
      ? artifact.image
      : artifact.image
      ? `http://localhost:5000${artifact.image}`
      : "https://via.placeholder.com/400x300?text=No+Image";

  /* ================= UI ================= */
  return (
    <div style={container}>
      {/* BACK BUTTON */}
      <button style={backBtn} onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <div style={detailsCard}>
        {/* IMAGE */}
        <img src={imageSrc} alt={artifact.name} style={img} />

        {/* DETAILS */}
        <div style={textArea}>
          <h2 style={title}>{artifact.name}</h2>

          <span style={badge}>
            {artifact.aiGenerated ? "AI Generated" : "Museum Artifact"}
          </span>

          <p><b>Category:</b> {artifact.category}</p>
          <p><b>Era:</b> {artifact.era}</p>

          <p style={description}>{artifact.description}</p>

          {/* BUTTONS */}
          <div style={actionRow}>
            <button onClick={() => translateResult("English", "en-US")} style={btn}>EN</button>
            <button onClick={() => translateResult("Hindi", "hi-IN")} style={btn}>हिंदी</button>
            <button onClick={() => translateResult("Marathi", "mr-IN")} style={btn}>मराठी</button>
            <button onClick={() => translateResult("French", "fr-FR")} style={btn}>FR</button>

            <button onClick={toggleVoice} style={voiceBtn}>
              {isSpeaking ? "🔇 Stop" : "🔊 Listen"}
            </button>
          </div>

          <button style={backGalleryBtn} onClick={() => navigate("/explore-gallery")}>
            Back to Gallery
          </button>
        </div>
      </div>

      {/* FEEDBACK SECTION */}
      <div style={feedbackWrapper}>
        <FeedbackForm
          artifactId={id}
          artifactName={artifact?.name}
        />
      </div>
    </div>
  );
}

export default ArtifactDetails;

/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  padding: "20px",
  background: "#f3e1cf",
  display: "flex",
  flexDirection: "column",
  alignItems: "center"
};

const loadingText = {
  textAlign: "center",
  marginTop: "50px"
};

const backBtn = {
  alignSelf: "flex-start",
  marginBottom: "10px",
  padding: "8px 12px",
  borderRadius: "8px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer"
};

const detailsCard = {
  display: "grid",
  gridTemplateColumns: "1fr 1.2fr",
  width: "100%",
  maxWidth: "900px",
  background: "#fff",
  borderRadius: "15px",
  overflow: "hidden",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const img = {
  width: "100%",
  height: "100%",
  objectFit: "cover"
};

const textArea = {
  padding: "20px"
};

const title = {
  margin: "0 0 10px 0"
};

const badge = {
  display: "inline-block",
  padding: "5px 10px",
  background: "#eab07a",
  borderRadius: "10px",
  marginBottom: "10px"
};

const description = {
  marginTop: "10px",
  lineHeight: "1.5"
};

const actionRow = {
  marginTop: "10px",
  display: "flex",
  gap: "8px",
  flexWrap: "wrap"
};

const btn = {
  padding: "6px 10px",
  borderRadius: "6px",
  border: "none",
  background: "#f0e6d8",
  cursor: "pointer"
};

const voiceBtn = {
  padding: "6px 10px",
  borderRadius: "6px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer"
};

const backGalleryBtn = {
  marginTop: "15px",
  padding: "8px 12px",
  borderRadius: "8px",
  border: "none",
  background: "#5b3a29",
  color: "#fff",
  cursor: "pointer"
};

const feedbackWrapper = {
  width: "100%",
  maxWidth: "900px",
  marginTop: "20px"
};