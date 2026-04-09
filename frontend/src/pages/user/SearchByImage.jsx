import { useState, useRef } from "react";
import axios from "axios";

function SearchByImage() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const videoRef = useRef(null);

  /* ================= UPLOAD IMAGE ================= */
  const handleUpload = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  /* ================= CAMERA START ================= */
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  /* ================= CAPTURE IMAGE ================= */
  const captureImage = () => {
    const canvas = document.createElement("canvas");
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      setImage(blob);
      setPreview(URL.createObjectURL(blob));
    }, "image/jpeg");
  };

  /* ================= SEARCH ================= */
  const searchArtifact = async () => {
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/artifacts/search-image",
        formData
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={container}>
      <h2>🔍 Search Artifact by Image</h2>

      {/* Upload */}
      <input type="file" accept="image/*" onChange={handleUpload} />

      {/* Camera */}
      <video ref={videoRef} autoPlay style={video}></video>

      <button onClick={startCamera}>📷 Start Camera</button>
      <button onClick={captureImage}>📸 Capture</button>

      {/* Preview */}
      {preview && <img src={preview} alt="preview" style={img} />}

      <button onClick={searchArtifact}>Search</button>

      {/* RESULT */}
      {result && (
        <div style={card}>
          <h3>{result.name}</h3>
          <p>{result.description}</p>
          <p><b>Era:</b> {result.era}</p>
          <p><b>Category:</b> {result.category}</p>
        </div>
      )}
    </div>
  );
}

export default SearchByImage;

/* ===== STYLES ===== */
const container = { padding: "20px", textAlign: "center" };
const video = { width: "300px", margin: "10px" };
const img = { width: "300px", marginTop: "10px" };
const card = { marginTop: "20px", background: "#fff", padding: "20px" };