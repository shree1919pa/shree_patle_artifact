import { useEffect, useState } from "react";
import axios from "axios";

function SearchHistory() {

  const [history, setHistory] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/history")
      .then(res => setHistory(res.data))
      .catch(err => console.log(err));

  }, []);

  return (

    <div style={{padding:"40px"}}>

      <h2>🕒 Search History</h2>

      {history.length === 0 && (
        <p>No history found</p>
      )}

      {history.map((item,index) => (

        <div key={index} style={card}>

          <h4>{item.artifactName}</h4>

          <p>
            {new Date(item.searchedAt).toLocaleString()}
          </p>

        </div>

      ))}

    </div>

  );
}

export default SearchHistory;


const card = {
  background:"#fff",
  padding:"15px",
  borderRadius:"10px",
  marginBottom:"10px"
};