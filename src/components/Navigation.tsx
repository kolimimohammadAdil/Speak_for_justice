"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="glass-panel" style={{ margin: "1rem 0", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 2rem", borderRadius: "16px", background: "var(--glass-bg)" }}>
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        <Link href="/" style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--primary)" }}>
          {t("appTitle")}
        </Link>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/file-complaint" className="btn">{t("fileComplaint")}</Link>
          <Link href="/status" style={{ padding: "0.5rem" }}>{t("checkStatus")}</Link>
        </div>
      </div>
      
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <select 
          className="input-field" 
          value={language} 
          onChange={(e) => setLanguage(e.target.value as any)}
          style={{ width: "auto", padding: "0.5rem", borderRadius: "8px" }}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी (Hindi)</option>
          <option value="te">తెలుగు (Telugu)</option>
        </select>
      </div>
    </nav>
  );
}
