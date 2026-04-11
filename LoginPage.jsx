// src/LoginPage.jsx
import React from "react";

function LoginPage({ onSelectRole }) {
  return (
    <div className="login-page">
      <h1>Kisaan Mitra</h1>
      <p>Speak in your language (Telugu/Hindi/local)</p>
      <p>Upload photo, speak, or show your field.</p>

      <div className="role-buttons">
        <button
          className="btn-farmer"
          onClick={() => onSelectRole("farmer")}
        >
          🧑‍🌾 Farmer Login
        </button>
        <button
          className="btn-expert"
          onClick={() => onSelectRole("expert")}
        >
          🧑‍🏫 Agricultural Professional Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;