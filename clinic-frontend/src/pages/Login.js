import { useState } from "react";
import API from "../api/axios";
import "../styles/main.css";

function Login() {
  const [email, setEmail] = useState("enrollment@darshan.ac.in");
  const [password, setPassword] = useState("password123");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      const role = res.data.user.role;

      if (role === "admin") window.location = "/admin";
      if (role === "patient") window.location = "/patient";
      if (role === "receptionist") window.location = "/reception";
      if (role === "doctor") window.location = "/doctor";

    } catch (err) {
      alert("Login Failed");
    }
  };

  return (
    <div className="login-container">
      <h1>Clinic Login</h1>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;