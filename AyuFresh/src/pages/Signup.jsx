import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    const res = await axios.post("http://localhost:5000/api/users/register", {
      name,
      email,
      password
    });

    localStorage.setItem("user", JSON.stringify(res.data));
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Signup</h2>
        <input onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button onClick={submit}>Signup</button>
      </div>
    </div>
  );
}

export default Signup;