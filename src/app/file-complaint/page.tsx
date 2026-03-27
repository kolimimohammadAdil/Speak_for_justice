"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";

interface Message {
  role: "assistant" | "user";
  content: string;
}

export default function FileComplaint() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Initial greeting based on language
  useEffect(() => {
    const greetings = {
      en: "Hello, I am here to help you register a police complaint. Please describe the incident in detail (what happened, where, and when).",
      hi: "नमस्ते, मैं आपकी पुलिस शिकायत दर्ज करने में मदद करने के लिए यहाँ हूँ। कृपया घटना का विस्तार से वर्णन करें (क्या हुआ, कहाँ, और कब)।",
      te: "నమస్కారం, పోలీస్ ఫిర్యాదు నమోదు చేయడానికి నేను ఇక్కడ ఉన్నాను. దయచేసి సంఘటనను వివరంగా వివరించండి (ఏమి జరిగింది, ఎక్కడ, మరియు ఎప్పుడు)."
    };
    setMessages([{ role: "assistant", content: greetings[language] }]);
  }, [language]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, language })
      });
      const data = await res.json();
      if (data.content) {
        setMessages((prev) => [...prev, data]);
      }
      
      // Auto-submit after sufficient chat context is generated
      if (newMessages.length >= 5) {
        const fullText = newMessages.map(m => `${m.role}: ${m.content}`).join("\n  ");
        await fetch('/api/submit', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language, rawText: fullText, incidentType: 'NLP Extracted Incident' })
        });
      }
    } catch (error) {
      console.error('Chat API Error:', error);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "1rem" }}>
      <div className="glass-panel" style={{ width: "100%", maxWidth: "800px", height: "70vh", display: "flex", flexDirection: "column" }}>
        <h2 style={{ marginBottom: "1rem", color: "var(--primary)" }}>{t("fileComplaint")}</h2>
        
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: "1rem", background: "rgba(0,0,0,0.1)", borderRadius: "12px", marginBottom: "1rem" }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ alignSelf: msg.role === "user" ? "flex-end" : "flex-start", maxWidth: "80%", padding: "1rem", borderRadius: "12px", background: msg.role === "user" ? "var(--primary)" : "var(--surface)", color: msg.role === "user" ? "#fff" : "var(--foreground)", border: msg.role === "assistant" ? "1px solid var(--border)" : "none", lineHeight: "1.5" }}>
              {msg.content}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem" }}>
          <input
            type="text"
            className="input-field"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
          />
          <button type="submit" className="btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
