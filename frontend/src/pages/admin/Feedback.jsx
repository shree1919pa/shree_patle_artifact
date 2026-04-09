import { useEffect, useState } from "react";
import axios from "axios";

function Feedback() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    const res = await axios.get("http://localhost:5000/api/feedback");
    setData(res.data);
  };

  return (
    <div style={container}>
      <h2>📊 User Feedback</h2>

      <table style={table}>
        <thead>
          <tr>
            <th>User</th>
            <th>Artifact</th>
            <th>Rating</th>
            <th>Comment</th>
          </tr>
        </thead>

        <tbody>
          {data.map((f) => (
            <tr key={f._id}>
              <td>{f.user}</td>
              <td>{f.artifactName}</td>
              <td>{f.rating} ⭐</td>
              <td>{f.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const container = { padding: "20px" };
const table = { width: "100%", borderCollapse: "collapse" };

export default Feedback;