import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Redirect if already logged in
  /*
  useEffect(() => {
    const existingId = localStorage.getItem("userId");
    if (existingId) navigate(`/account/${existingId}`);
  }, [navigate]);
  */

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        setMessage("Invalid username or password");
        return;
      }

      const loginObj = await res.json();

      if (!loginObj.id) {
        setMessage("Login error: server did not return user ID");
        return;
      }

      localStorage.setItem("userId", String(loginObj.id));

      navigate(`/account/${loginObj.id}`);
    } catch (err) {
      console.error(err);
      setMessage("Error connecting to server");
    }
  };

  return (
    <div style={{ maxWidth: 300, margin: "40px auto" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: 10 }}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>

        <button type="submit" style={{ width: "100%" }}>
          Login
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{ width: "auto", marginTop: "20px" }}
        >
          Return
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;