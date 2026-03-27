"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "75vh", textAlign: "center" }}>
      <div className="glass-panel" style={{ maxWidth: "800px", padding: "4rem 2rem", width: "100%" }}>
        <h1 style={{ marginBottom: "1.5rem", background: "linear-gradient(to right, var(--primary), #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          {t("appTitle")}
        </h1>
        <p style={{ fontSize: "1.25rem", color: "var(--foreground)", opacity: 0.8, marginBottom: "3rem", lineHeight: "1.6" }}>
          An intelligent, conversational AI platform designed to make filing police complaints simple, accurate, and accessible in multiple languages.
        </p>
        
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/file-complaint" className="btn" style={{ fontSize: "1.1rem", padding: "1rem 2rem" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="12" y1="18" x2="12" y2="12"></line>
              <line x1="9" y1="15" x2="15" y2="15"></line>
            </svg>
            {t("fileComplaint")}
          </Link>
          <Link href="/status" className="btn" style={{ fontSize: "1.1rem", padding: "1rem 2rem", backgroundColor: "var(--surface)", color: "var(--foreground)", border: "1px solid var(--border)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {t("checkStatus")}
          </Link>
        </div>
      </div>
    </div>
  );
}
