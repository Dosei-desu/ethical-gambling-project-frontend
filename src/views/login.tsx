import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/user";

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  /*
  useEffect(() => {
    const existingId = localStorage.getItem("userId");
    if (existingId) {
      navigate(`/account/${existingId}`);
    }
  }, [navigate]);
  */

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const { id } = await login({ username, password }); //LoginRequest

      if (!id) {
        setMessage("Login error: server did not return user ID!");
        return;
      }

      localStorage.setItem("userId", String(id));
      onLogin();
      navigate(`/account/${id}`);
    } catch (err) {
      console.error(err);
      setMessage("Invalid username or password!");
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
          onClick={() => navigate("/register")}
          style={{ width: "100%", marginTop: "25px" }}
        >
          Register new account
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{ width: "auto", marginTop: "25px" }}
        >
          Return
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;