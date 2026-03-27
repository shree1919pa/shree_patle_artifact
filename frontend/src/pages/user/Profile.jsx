import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    axios.get("http://localhost:5000/api/auth/profile", {
      headers:{
        Authorization:`Bearer ${localStorage.getItem("token")}`
      }
    })
    .then(res => setUser(res.data))
    .catch(err => console.log(err));

  },[]);

  if(!user) return <p>Loading...</p>;

  return (

    <div style={{padding:"40px"}}>

      <h2>👤 User Profile</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

    </div>
  );
}

export default Profile;