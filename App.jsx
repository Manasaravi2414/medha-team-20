// src/App.jsx
import React, { useState } from "react";
import "./App.css";

import LoginPage from "./LoginPage";
import FarmerDashboard from "./FarmerDashboard";
import ExpertDashboard from "./ExpertDashboard";

function App() {
  const [role, setRole] = useState("");      // "", "farmer", "expert"
  const [lang, setLang] = useState("en");    // "en" or "te"

  return (
    <div className="app">
      {/* Language toggle bar at top */}
      <div className="lang-bar">
        <button
          className={lang === "en" ? "active-lang" : ""}
          onClick={() => setLang("en")}
        >
          English
        </button>
        <button
          className={lang === "te" ? "active-lang" : ""}
          onClick={() => setLang("te")}
        >
          తెలుగు
        </button>
      </div>

      {/* Login / Dashboards */}
      {role === "" ? (
        <LoginPage onSelectRole={setRole} lang={lang} />
      ) : role === "farmer" ? (
        <FarmerDashboard lang={lang} />
      ) : (
        <ExpertDashboard lang={lang} />
      )}
    </div>
  );
}

export default App;