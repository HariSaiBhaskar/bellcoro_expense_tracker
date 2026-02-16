import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input placeholder="Name"
        onChange={(e)=>setForm({...form, name:e.target.value})}
      />
      <input placeholder="Email"
        onChange={(e)=>setForm({...form, email:e.target.value})}
      />
      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form, password:e.target.value})}
      />
      <button>Register</button>
    </form>
  );
}

export default Register;
