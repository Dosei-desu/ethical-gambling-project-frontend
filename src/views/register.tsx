import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/user";
import type { RegisterRequest } from "../api/user";

const Register: React.FC = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const registerRequest: RegisterRequest = {
      username,
      password,
      email,
    };

    try {
      const user = await register(registerRequest);

      if (!user.id) {
        setMessage("Registration error!");
        return;
      }

      localStorage.setItem("userId", String(user.id));
      navigate(`/account/${user.id}`);
    } catch (err) {
      console.error(err);
      setMessage("Registration failed. Username or email may already exist.");
    }
  };

  return (
    <div style={{ maxWidth: 300, margin: "40px auto" }}>
      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: 10 }}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%" }}
            required
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%" }}
            required
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%" }}
            required
          />
        </div>

        <button type="submit" style={{ width: "100%" }}>
          Register
        </button>

        <button
          type="button"
          onClick={() => navigate("/login")}
          style={{ width: "auto", marginTop: "20px" }}
        >
          Back to Login
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Register;