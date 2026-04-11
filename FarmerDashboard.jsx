// src/FarmerDashboard.jsx
import React, { useState, useEffect } from "react";
import FarmerProfile from "./FarmerProfile";
import AIAssistant from "./AIAssistant";

const FarmerDashboard = ({ lang = "en" }) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [problems, setProblems] = useState([]);

  // Problem form
  const [crop, setCrop] = useState("Cotton");
  const [problem, setProblem] = useState("");
  const [type, setType] = useState("text");

  // Farmer identity (mock; later use real user id)
  const farmerName = "Naraiah, Warangal";

  // Poll backend every 3 seconds to get latest problems
  useEffect(() => {
    const poll = () => {
      fetch("/api/problems")
        .then(res => res.json())
        .then(data => {
          // Only keep problems for this farmer
          const myProblems = (data.problems || []).filter(p =>
            p.farmer.includes(farmerName)
          );
          setProblems(myProblems);
        });
    };

    poll();
    const interval = setInterval(poll, 3000); // auto‑refresh every 3s
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      farmer: farmerName,
      crop,
      problem,
      type,
    };

    try {
      const res = await fetch("/api/problem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const data = await res.json();
        alert(
          lang === "en"
            ? `✅ Your problem has been saved!\nProblem ID: ${data.problem.id}`
            : `✅ మీ సమస్య సేవ్ అయింది!\nసమస్య ID: ${data.problem.id}`
        );
        setProblems(ps => [data.problem, ...ps]); // add to UI
        setProblem("");
      } else {
        alert(
          lang === "en"
            ? "❌ Failed to save problem. Check if backend is running."
            : "❌ సమస్య సేవ్ చేయలేకపోయాం. బ్యాకెండ్ నడుస్తుందో చూడండి."
        );
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const myProblems = problems;

  return (
    <div className="dashboard">
      <h1>
        {lang === "en" ? "Kisaan Mitra – Farmer Dashboard" : "కిసాన్ మిత్రా – రైతు డాష్‌బోర్డ్"}
      </h1>

      <div className="tabs">
        <button
          onClick={() => setActiveTab("profile")}
          className={activeTab === "profile" ? "active" : ""}
        >
          {lang === "en" ? "Profile" : "ప్రొఫైల్"}
        </button>
        <button
          onClick={() => setActiveTab("dashboard")}
          className={activeTab === "dashboard" ? "active" : ""}
        >
          {lang === "en" ? "Dashboard" : "డాష్‌బోర్డ్"}
        </button>
        <button
          onClick={() => setActiveTab("submit")}
          className={activeTab === "submit" ? "active" : ""}
        >
          {lang === "en" ? "Submit Problem" : "సమస్య సమర్పించండి"}
        </button>
        <button
          onClick={() => setActiveTab("videos")}
          className={activeTab === "videos" ? "active" : ""}
        >
          {lang === "en" ? "Video Solutions" : "వీడియో సమాధానాలు"}
        </button>
        <button
          onClick={() => setActiveTab("ai")}
          className={activeTab === "ai" ? "active" : ""}
        >
          {lang === "en" ? "AI Assistant" : "AI సహాయకుడు"}
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "profile" && <FarmerProfile lang={lang} />}

        {activeTab === "dashboard" && (
          <div>
            <h3>
              {lang === "en" ? "Your Problems" : "మీ సమస్యలు"}
            </h3>
            {myProblems.length === 0 ? (
              <p>
                {lang === "en"
                  ? "No problems submitted yet."
                  : "ఇంకా సమస్యలు సమర్పించలేదు."}
              </p>
            ) : (
              <div className="problem-list">
                {myProblems.map((p) => (
                  <div key={p.id} className="problem-card">
                    <h4>#{p.id} – {p.crop}</h4>
                    <div>
                      <strong>
                        {lang === "en" ? "Problem:" : "సమస్య:"}
                      </strong>{" "}
                      {p.problem}<br />
                      <strong>
                        {lang === "en" ? "Status:" : "స్థితి:"}
                      </strong>{" "}
                      <span className={`status-${p.status}`}>
                        {p.status}
                      </span>
                    </div>
                    {p.solution && (
                      <div className="solution-box">
                        <strong>
                          {lang === "en"
                            ? "Expert Solution:"
                            : "నిపుణుడి పరిష్కారం:"}
                        </strong>{" "}
                        {p.solution}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "submit" && (
          <div className="form-section">
            <h3>
              {lang === "en" ? "Submit New Problem" : "కొత్త సమస్య సమర్పించండి"}
            </h3>

            <form onSubmit={handleSubmit}>
              <div>
                <label>{lang === "en" ? "Crop" : "పంట"}</label>
                <select value={crop} onChange={e => setCrop(e.target.value)}>
                  <option value="Cotton">
                    {lang === "en" ? "Cotton" : "పత్తి"}
                  </option>
                  <option value="Rice">
                    {lang === "en" ? "Rice" : "బియ్యం"}
                  </option>
                  <option value="Mango">
                    {lang === "en" ? "Mango" : "మామిడి"}
                  </option>
                  <option value="Others">
                    {lang === "en" ? "Others" : "ఇతర"}
                  </option>
                </select>
              </div>

              <div>
                <label>
                  {lang === "en"
                    ? "How do you want to describe your problem?"
                    : "మీ సమస్యను ఎలా వివరించాలనుకుంటున్నారు?"}
                </label>
                <div>
                  <label>
                    <input
                      type="radio"
                      value="text"
                      checked={type === "text"}
                      onChange={() => setType("text")}
                    />
                    {lang === "en" ? "Text" : "టెక్స్ట్"}
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="audio"
                      checked={type === "audio"}
                      onChange={() => setType("audio")}
                    />
                    {lang === "en" ? "Audio" : "ఆడియో"}
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="video"
                      checked={type === "video"}
                      onChange={() => setType("video")}
                    />
                    {lang === "en" ? "Video" : "వీడియో"}
                  </label>
                </div>
              </div>

              {type === "text" && (
                <div>
                  <label>
                    {lang === "en"
                      ? "Your description (in your language)"
                      : "మీ వివరణ (మీ భాషలో)"}
                  </label>
                  <textarea
                    value={problem}
                    onChange={e => setProblem(e.target.value)}
                    placeholder={
                      lang === "en"
                        ? "Example: Leaves are turning yellow in my cotton field"
                        : "ఉదాహరణ: పత్తి పొలంలో ఆకులు పసుపు రంగు మారుతున్నాయి"
                    }
                    rows="4"
                  />
                </div>
              )}

              {(type === "audio" || type === "video") && (
                <div>
                  <p>
                    {type === "audio"
                      ? lang === "en"
                        ? "Tap to record your problem"
                        : "మీ సమస్యను రికార్డ్ చేయడానికి నొక్కండి"
                      : lang === "en"
                      ? "Record a short video of your field"
                      : "మీ పొలం గురించి చిన్న వీడియో రికార్డ్ చేయండి"}
                  </p>
                  <button type="button" disabled>
                    {type === "audio"
                      ? lang === "en"
                        ? "Record Audio"
                        : "ఆడియో రికార్డ్"
                      : lang === "en"
                      ? "Record Video"
                      : "వీడియో రికార్డ్"}
                  </button>
                </div>
              )}

              <button type="submit">
                {lang === "en" ? "Send to Expert" : "నిపుణుడికి పంపండి"}
              </button>
            </form>
          </div>
        )}

        {activeTab === "videos" && (
          <div>
            <h3>
              {lang === "en" ? "Video Solutions & Reviews" : "వీడియో సమాధానాలు & సమీక్షలు"}
            </h3>
            <p>
              {lang === "en"
                ? 'Example: “How to handle yellow leaves in cotton – Telugu”'
                : "ఉదాహరణ: పత్తిలో ఆకులు పసుపు రంగు మారినప్పుడు ఎలా చేయాలి – తెలుగు"}
            </p>
          </div>
        )}

        {activeTab === "ai" && (
          <AIAssistant lang={lang} />
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;