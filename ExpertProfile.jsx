// src/ExpertProfile.jsx (updated)
import React from "react";

function ExpertProfile({ lang = "en", solvedCount = 0, pendingCount = 0 }) {
  return (
    <div className="expert-profile-page">
      <h2>
        {lang === "en"
          ? "👨‍🏫 Agricultural Expert Profile"
          : "👨‍🏫 వ్యవసాయ నిపుణుడి ప్రొఫైల్"}
      </h2>

      <div className="profile-card">
        <div className="field-row">
          <strong>
            {lang === "en" ? "Name:" : "పేరు:"}
          </strong>
          <span>Dr. Reddy</span>
        </div>
        <div className="field-row">
          <strong>
            {lang === "en" ? "Specialization:" : "ప్రత్యేకత:"}
          </strong>
          <span>Cotton, Rice, Pesticides</span>
        </div>
        <div className="field-row">
          <strong>
            {lang === "en" ? "Location:" : "స్థలం:"}
          </strong>
          <span>Warangal, Telangana</span>
        </div>
        <div className="field-row">
          <strong>
            {lang === "en" ? "Experience:" : "అనుభవం:"}
          </strong>
          <span>12 years</span>
        </div>
        <div className="field-row">
          <strong>
            {lang === "en" ? "Rating:" : "రేటింగ్:"}
          </strong>
          <span>★4.8</span>
        </div>
        <div className="field-row">
          <strong>
            {lang === "en"
              ? "Problems Solved:"
              : "సమస్యలు పరిష్కరించబడ్డాయి:"}
          </strong>
          <span>{solvedCount}</span>
        </div>
        <div className="field-row">
          <strong>
            {lang === "en"
              ? "Pending Cases:"
              : "పెండింగ్ కేసులు:"}
          </strong>
          <span>{pendingCount}</span>
        </div>
      </div>

      <p className="profile-note">
        {lang === "en"
          ? "You are helping farmers from across Telangana solve their crop problems."
          : "మీరు తెలంగాణలోని రైతుల పంట సమస్యలకు సహాయం చేస్తున్నారు."}
      </p>
    </div>
  );
}

export default ExpertProfile;