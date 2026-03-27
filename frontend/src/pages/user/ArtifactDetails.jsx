import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ArtifactDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [artifact, setArtifact] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/artifacts/${id}`)
      .then(res => setArtifact(res.data))
      .catch(console.error);
  }, [id]);

  if (!artifact) return <p>Loading...</p>;

  const imageSrc =
    artifact.image && artifact.image.startsWith("http")
      ? artifact.image
      : `http://localhost:5000${artifact.image}`;

  return (
    <div style={container}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      {artifact.image && (
        <img src={imageSrc} alt={artifact.name} style={img} />
      )}

      <h2>{artifact.name}</h2>
      <p><b>Era:</b> {artifact.era}</p>
      <p><b>Category:</b> {artifact.category}</p>
      <p>{artifact.description}</p>
    </div>
  );
}

const container = {
  padding: 40,
  textAlign: "center"
};

const img = {
  width: 350,
  borderRadius: 12,
  marginBottom: 20
};

export default ArtifactDetails;