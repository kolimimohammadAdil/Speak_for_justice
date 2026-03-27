"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";

interface Complaint {
  id: string;
  incidentType: string;
  status: string;
  createdAt: string;
}

export default function StatusDashboard() {
  const { t } = useLanguage();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/complaints')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setComplaints(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "1rem" }}>
      <div className="glass-panel" style={{ width: "100%", maxWidth: "1000px", minHeight: "70vh" }}>
        <h2 style={{ marginBottom: "2rem", color: "var(--primary)" }}>{t("dashboard")}</h2>
        
        {loading ? (
           <p style={{ color: "var(--foreground)", opacity: 0.7 }}>Loading complaints...</p>
        ) : complaints.length === 0 ? (
           <p style={{ color: "var(--foreground)", opacity: 0.7 }}>No complaints found.</p>
        ) : (
          <div style={{ display: "grid", gap: "1rem" }}>
            {complaints.map(c => (
              <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px" }}>
                <div>
                  <p style={{ fontWeight: "bold", fontSize: "1.1rem", marginBottom: "0.25rem" }}>ID: {c.id}</p>
                  <p style={{ color: "var(--foreground)", opacity: 0.8 }}>Type: {c.incidentType}</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--foreground)", opacity: 0.6 }}>Date: {new Date(c.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <span style={{ padding: "0.5rem 1rem", borderRadius: "99px", background: "var(--success)", color: "#fff", fontWeight: "bold", fontSize: "0.85rem", letterSpacing: "1px" }}>
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
