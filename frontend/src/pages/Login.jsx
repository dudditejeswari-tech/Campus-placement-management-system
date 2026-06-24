import { useState } from "react";
import "../App.css";

function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = async (e) => {
e.preventDefault();

const res = await fetch("http://localhost:5000/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ email, password }),
});

const data = await res.json();

if (res.ok) {
  alert("Login Successful");
  window.location.href = "/dashboard";
   window.location.href = "/companydashboard";
} else {
  alert(data.message);
}

};

return (
<div className="page-container">
<div className="form-card">
<h1>Campus Placement Management</h1>
<h2>Student Login</h2>

    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  </div>
</div>

);
}

export default Login;