import { useState } from "react";
import axios from "axios";

function AISearch() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError("");
  };

  const handleSearch = async () => {
    if (!image) {
      setError("Please upload an image");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("image", image);

      const res = await axios.post(
        "http://localhost:5000/api/ai/search-by-image",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" }
        }
      );

      setResult(res.data);
    } catch (err) {
      setError("Unable to analyze image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2>📸 Search Artifact by Image</h2>

      <input type="file" accept="image/*" onChange={handleImageChange} />

      {preview && (
        <img src={preview} alt="preview" style={previewStyle} />
      )}

      <button onClick={handleSearch} style={btn}>
        {loading ? "Analyzing..." : "Search Artifact"}
      </button>

      {error && <p style={errorText}>{error}</p>}

      {result && (
        <div style={card}>
          <h3>{result.name}</h3>
          <p><b>Category:</b> {result.category}</p>
          <p><b>Era:</b> {result.era}</p>
          <p>{result.description}</p>

          {result.aiGenerated && (
            <p style={{ color: "green" }}>AI Generated Result</p>
          )}
        </div>
      )}
    </div>
  );
}

export default AISearch;

/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  background: "#f4e2cf",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingTop: "40px",
  gap: "15px"
};

const previewStyle = {
  width: "220px",
  borderRadius: "12px",
  marginTop: "10px"
};

const btn = {
  padding: "10px 25px",
  borderRadius: "20px",
  border: "none",
  background: "#eab07a",
  cursor: "pointer"
};

const card = {
  marginTop: "20px",
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  width: "70%"
};

const errorText = {
  color: "red"
};
