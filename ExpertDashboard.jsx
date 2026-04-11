// src/ExpertDashboard.jsx
import React, { useEffect, useState } from "react";
import ExpertProfile from "./ExpertProfile";

const ExpertDashboard = ({ lang = "en" }) => {
  const [activeTab, setActiveTab] = useState("problems");
  const [problems, setProblems] = useState([]);

  // Auto‑poll backend every 3 seconds
  useEffect(() => {
    const poll = () => {
      fetch("/api/problems")
        .then(res => res.json())
        .then(data => {
          setProblems(data.problems || []);
        });
    };

    poll();
    const interval = setInterval(poll, 3000);
    return () => clearInterval(interval);
  }, []);

  const sendSolution = (id) => {
    const solution = prompt(
      lang === "en"
        ? "Enter your recommendation in simple language (Telugu/Hindi/English):"
        : "మీ సూచనను సరళ భాషలో రాయండి (తెలుగు/హిందీ/ఆంగ్లం):"
    );
    if (!solution) return;

    fetch(`/api/solution/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ solution }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert(
            lang === "en"
              ? "✅ Solution sent to farmer!"
              : "✅ సమాధానం రైతుకు పంపబడింది!"
          );
          setProblems(ps => ps.map(p => p.id === id ? data.problem : p));
        } else {
          alert(
            lang === "en"
              ? "❌ Failed to send solution."
              : "❌ సమాధానం పంపాలేకపోయాం."
          );
        }
      })
      .catch(err => {
        alert("Error: " + err.message);
      });
  };

  const solvedProblems = problems.filter(p => p.status === "solved");
  const pendingProblems = problems.filter(p => p.status === "pending");

  return (
    <div className="dashboard">
      <h1>
        {lang === "en"
          ? "Kisaan Mitra – Expert Dashboard"
          : "కిసాన్ మిత్రా – నిపుణుడి డాష్‌బోర్డ్"}
      </h1>

      <div className="tabs">
        <button
          onClick={() => setActiveTab("problems")}
          className={activeTab === "problems" ? "active" : ""}
        >
          {lang === "en" ? "Problems" : "సమస్యలు"}
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={activeTab === "profile" ? "active" : ""}
        >
          {lang === "en" ? "Profile" : "ప్రొఫైల్"}
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "problems" && (
          <div>
            <h2>
              {lang === "en"
                ? "Problems from Farmers"
                : "రైతుల నుండి వచ్చిన సమస్యలు"}
            </h2>

            <div className="stats">
              <div>
                {lang === "en" ? "Problems Pending:" : "సమస్యలు పెండింగ్‌లో:"}{" "}
                {pendingProblems.length}
              </div>
              <div>
                {lang === "en" ? "Problems Solved:" : "సమస్యలు పరిష్కరించబడ్డాయి:"}{" "}
                {solvedProblems.length}
              </div>
            </div>

            {problems.length === 0 ? (
              <p>
                {lang === "en"
                  ? "No problems yet."
                  : "ఇంకా సమస్యలు వచ్చలేదు."}
              </p>
            ) : (
              <div className="problem-list">
                {problems.map((p) => (
                  <div key={p.id} className="problem-card">
                    <h4>#{p.id} – {p.crop}</h4>
                    <div>
                      <strong>
                        {lang === "en" ? "Farmer:" : "రైతు:"}
                      </strong>{" "}
                      {p.farmer}<br />
                      <strong>
                        {lang === "en" ? "Problem:" : "సమస్య:"}
                      </strong>{" "}
                      {p.problem}<br />
                      <strong>
                        {lang === "en" ? "Type:" : "రకం:"}
                      </strong>{" "}
                      {p.type}<br />
                      <strong>
                        {lang === "en" ? "Status:" : "స్థితి:"}
                      </strong>{" "}
                      <span
                        className={`status-${p.status}`}
                      >
                        {p.status}
                      </span>
                    </div>
                    {p.solution && (
                      <div className="solution-box">
                        <strong>
                          {lang === "en"
                            ? "Solution:"
                            : "సమాధానం:"}
                        </strong>{" "}
                        {p.solution}
                      </div>
                    )}
                    {p.status === "pending" && (
                      <button
                        className="btn-solve"
                        onClick={() => sendSolution(p.id)}
                      >
                        {lang === "en"
                          ? "Send Solution"
                          : "సమాధానం పంపండి"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "profile" && (
          <ExpertProfile
            lang={lang}
            solvedCount={solvedProblems.length}
            pendingCount={pendingProblems.length}
          />
        )}
      </div>
    </div>
  );
};

export default ExpertDashboard;