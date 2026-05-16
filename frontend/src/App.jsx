import { useState } from "react";

import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Student from "./pages/Student";
import Verifier from "./pages/Verifier";
import Blockchain from "./pages/Blockchain";

import "./index.css";

export default function App() {

  const [user, setUser] = useState(null);

  const [page, setPage] = useState("dashboard");

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2>EduVerify</h2>

        <p>
          {user.role.toUpperCase()}
        </p>

        <button onClick={() => setPage("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => setPage("blockchain")}>
          Blockchain
        </button>

        <button onClick={logout}>
          Logout
        </button>

      </div>

      {/* CONTENT */}
      <div className="content">

        {page === "dashboard" && (
          <>
            {user.role === "admin" && <Admin />}

            {user.role === "student" && (
              <Student matric={user.matric} />
            )}

            {user.role === "verifier" && <Verifier />}
          </>
        )}

        {page === "blockchain" && (
          <Blockchain />
        )}

      </div>

    </div>
  );
}