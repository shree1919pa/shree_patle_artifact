import { useState } from "react";
import axios from "axios";

function FeedbackForm({ artifactId, artifactName }) {
  const [user, setUser] = useState(localStorage.getItem("userName") || "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");

  const submitFeedback = async () => {
    if (!artifactId || !artifactName) {
      setMsg("❌ Artifact not loaded");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/feedback",
        {
          user,
          artifactId,
          artifactName,
          rating,
          comment
        }
      );

      console.log(res.data);
      setMsg("✅ Feedback submitted successfully!");
      setComment("");
    } catch (err) {
      console.error("FULL ERROR:", err.response?.data || err.message);
      setMsg("❌ Failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={container}>
      <h3>⭐ Share Your Feedback</h3>

      {msg && <p>{msg}</p>}

      <input
        type="text"
        placeholder="Your Name"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        style={input}
      />

      <div>
        <label>Rating: </label>
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>
      </div>

      <textarea
        placeholder="Write your feedback..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={textarea}
      />

      <button onClick={submitFeedback} style={btn}>
        Submit Feedback
      </button>
    </div>
  );
}

export default FeedbackForm;

/* ===== STYLES ===== */

const container = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px"
};

const textarea = {
  width: "100%",
  height: "100px",
  marginTop: "10px",
  padding: "10px",
  borderRadius: "8px"
};

const btn = {
  marginTop: "10px",
  padding: "10px",
  border: "none",
  borderRadius: "10px",
  background: "#eab07a",
  cursor: "pointer"
};