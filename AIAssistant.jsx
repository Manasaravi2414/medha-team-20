// src/AIAssistant.jsx
import React, { useState } from "react";

// Simple mock AI responses (for demo)
const getMockAIResponse = (text, lang) => {
  const q = text.toLowerCase();

  if (lang === "en") {
    if (q.includes("yellow leaves")) {
      return "Leaves turning yellow can be due to nutrient deficiency, especially nitrogen or potassium. Please reduce excess water and consider applying a balanced NPK fertilizer.";
    }
    if (q.includes("pest") || q.includes("bug")) {
      return "Check for leafhoppers or aphids. Use a recommended pesticide such as imidacloprid at the recommended dose as per local agricultural office.";
    }
    if (q.includes("water") || q.includes("irrigation")) {
      return "Provide 2–3 cm of water every 7–10 days during critical growth. Avoid waterlogging in clay soils.";
    }
    return "I’m your Kisaan Mitra AI assistant. I can help you with crop, fertilizer, and pest problems. Please describe your issue clearly.";
  } else {
    // Telugu responses (mock)
    if (q.includes("yellow leaves") || q.includes("పచ్చ") || q.includes("ఎల్లో")) {
      return "ఆకులు పసుపు రంగు మారితే సాధారణంగా పోషక లోపం వల్ల ఉంటుంది. నీటిని తగ్గించి, సరైన NPK ఎరువు ఉపయోగించండి.";
    }
    if (q.includes("pest") || q.includes("insect") || q.includes("పురుగు") || q.includes("కీటక")) {
      return "ఎలుకలు లేదా కీటకాలు ఉన్నాయో చెక్ చేయండి. స్థానిక కృషి అధికారం సూచించిన హెక్టోలీటర్‌కు సరైన కీటకనాశిని ఉపయోగించండి.";
    }
    if (q.includes("water") || q.includes("irrigation") || q.includes("నీరు") || q.includes("సించించడం")) {
      return "ముఖ్యమైన పెరుగుదల కాలంలో 7–10 రోజులకు ఒకసారి 2–3 సెంటీమీటర్ నీరు ఇవ్వండి. బురద నేలలో నీరు గుంటలుగా ఉంచకండి.";
    }
    return "నేను మీ కృషి సమస్యలకు సహాయం చేసే కిసాన్ మిత్రా AI సహాయకుడు. మీ సమస్యను స్పష్టంగా వివరించండి.";
  }
};

function AIAssistant({ lang = "en" }) {
  const [messages, setMessages] = useState([
    {
      type: "ai",
      text: lang === "en"
        ? "Hello! I’m your AI assistant. How can I help you with your farming problem?"
        : "హాయ్! నేను మీ సహాయం కోసం ఉన్న AI సహాయకుడు. మీ కృషి సమస్య ఏమిటి?",
    },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;

    const userMsg = { type: "user", text: input };
    setMessages(ms => [...ms, userMsg]);

    const aiResponse = getMockAIResponse(input, lang);

    setTimeout(() => {
      setMessages(ms => [...ms, { type: "ai", text: aiResponse }]);
    }, 800);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      send();
    }
  };

  return (
    <div className="ai-assistant">
      <h3>
        {lang === "en" ? "🔊 AI Assistant" : "🔊 AI సహాయకుడు"}
      </h3>

      <div className="chat-box">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`chat-msg ${m.type}`}
          >
            <p>{m.text}</p>
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={
            lang === "en"
              ? "Describe your farming problem..."
              : "మీ కృషి సమస్యను తెలుగులో వివరించండి..."
          }
        />
        <button onClick={send}>
          {lang === "en" ? "Send" : "పంపు"}
        </button>
      </div>
    </div>
  );
}

export default AIAssistant;