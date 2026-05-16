import { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {

  const [role, setRole] = useState("admin");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const login = async () => {

    setMessage("");

    // STUDENT LOGIN
    if (role === "student") {

      try {

        const res = await axios.get(
          `http://localhost:5001/student/${username}`
        );

        if (res.data) {

          onLogin({
            role: "student",
            matric: username,
            student: res.data
          });

        } else {

          setMessage("Student not found");

        }

      } catch {

        setMessage("Invalid matric number");

      }

      return;
    }

    // ADMIN + VERIFIER LOGIN
    try {

      const res = await axios.post(
        "http://localhost:5001/login",
        {
          role,
          username,
          password
        }
      );

      if (res.data.success) {

        onLogin({
          role,
          username
        });

      } else {

        setMessage(res.data.message);

      }

    } catch {

      setMessage("Login failed");

    }

  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2 style={{ textAlign: "center" }}>
          Onyema VerifiedNG
        </h2>

        <select
          className="input"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="student">Student</option>
          <option value="verifier">Verifier</option>
        </select>

        <input
          className="input"
          placeholder={
            role === "student"
              ? "Enter Matric Number"
              : "Enter Username"
          }
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {role !== "student" && (
          <input
            type="password"
            className="input"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}

        {message && (
          <p style={{ color: "red" }}>
            {message}
          </p>
        )}

        <button className="btn" onClick={login}>
          Login
        </button>

      </div>

    </div>
  );
}