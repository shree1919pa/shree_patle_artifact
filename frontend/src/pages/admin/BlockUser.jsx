import { useEffect, useState } from "react";
import axios from "axios";

function BlockUser() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/users");
    setUsers(res.data);
  };

  const toggleBlock = async (id) => {
    await axios.put(`http://localhost:5000/api/admin/block-user/${id}`);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Block / Unblock Users</h2>

      {users.map((u) => (
        <div key={u._id} style={card}>
          <p><b>{u.name}</b> ({u.email})</p>

          <button
            style={{
              ...btn,
              background: u.isBlocked ? "#4caf50" : "#e63946"
            }}
            onClick={() => toggleBlock(u._id)}
          >
            {u.isBlocked ? "Unblock" : "Block"}
          </button>
        </div>
      ))}
    </div>
  );
}

const card = {
  background: "#f4e2cf",
  padding: "15px",
  marginBottom: "10px",
  borderRadius: "10px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const btn = {
  padding: "8px 15px",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer"
};

export default BlockUser;
