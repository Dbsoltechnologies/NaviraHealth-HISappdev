import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, LogOut, Stethoscope } from "lucide-react";
import "./Welcome.css";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div className="welcome-card">
        <div className="welcome-brand">
          <div className="welcome-logo">NH</div>
          <div>
            <p className="welcome-brand-name">NAVIRA HEALTH</p>
            <p className="welcome-brand-sub">Multispeciality Clinic</p>
          </div>
        </div>

        <div className="welcome-icon">
          <Stethoscope size={40} strokeWidth={1.6} aria-hidden="true" />
        </div>

        <p className="welcome-eyebrow">Signed in successfully</p>
        <h1 className="welcome-title">Welcome, Admin</h1>
        <p className="welcome-message">
          You are now signed in to the Navira Health Hospital Information System.
          Choose an application to continue.
        </p>

        <button
          type="button"
          className="welcome-primary"
          onClick={() => navigate("/select-application")}
        >
          <span>Continue to Applications</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="welcome-secondary"
          onClick={() => navigate("/login")}
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}
