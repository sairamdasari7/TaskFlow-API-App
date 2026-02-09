import React from "react";
import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const token = localStorage.getItem("token");
  const [isLogged, setIsLogged] = useState(!!token);

  const logout = () => {
    localStorage.removeItem("token");
    setIsLogged(false);
  };

  return (
    <div className="container">
      <h1>TaskFlow</h1>

      {isLogged ? (
        <>
          <button className="logout" onClick={logout}>
            Logout
          </button>
          <Dashboard />
        </>
      ) : (
        <Login onLogin={() => setIsLogged(true)} />
      )}
    </div>
  );
}
