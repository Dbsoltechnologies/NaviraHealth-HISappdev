
import React, { useState } from "react";
import {
  UserRound,
  LockKeyhole,
  CalendarDays,
  BedDouble,
  Pill,
  FlaskConical,
  FileText,
  Stethoscope,
} from "lucide-react";

import "../Login.css";

export default function Login({ onLogin }) {
  const [userId, setUserId] = useState("Admin");
  const [password, setPassword] = useState("Admin@123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedUserId = userId.trim();

    if (!trimmedUserId || !password) {
      setError("Please enter your User ID and password.");
      return;
    }

    
    const isHospitalAdmin =
      trimmedUserId === "Admin" && password === "Admin@123";
    const isEmrAdmin = trimmedUserId === "emr" && password === "emr admin";

    if (!isHospitalAdmin && !isEmrAdmin) {
      setError("Invalid User ID or password.");
      return;
    }

    if (typeof onLogin !== "function") {
      setError("Login authentication is not connected yet.");
      return;
    }

    try {
      setLoading(true);
      await onLogin(trimmedUserId, password);
      setSuccess("Signed in successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: CalendarDays,
      text: "Patient intake and\nhealth records",
    },
    {
      icon: BedDouble,
      text: "Outpatient and inpatient\ncharges",
    },
    {
      icon: Pill,
      text: "Medication dispensing\nand inventory",
    },
    {
      icon: FlaskConical,
      text: "Lab, imaging and blood bank\nservices",
    },
    {
      icon: BedDouble,
      text: "Bed assignment and ward\nmanagement",
    },
    {
      icon: FileText,
      text: "Electronic health records\nand prescriptions",
    },
  ];

  return (
    <div className="login-page">

      {/* LEFT INFORMATION SECTION */}
      <section className="login-left">

        <div className="clinic-brand">
          <div className="clinic-logo">NH</div>

          <div>
            <h3>NAVIRA HEALTH MULTISPECIALITY CLINIC</h3>
            <p>Hospital Information System</p>
          </div>
        </div>

        <div className="hero-content">
          <h1>
            Connected care for every patient,
            <br />
            from <span>first visit through discharge.</span>
          </h1>

          <p className="hero-description">
            Coordinate appointments, diagnostics, medication and billing
            through one shared patient record.
          </p>
        </div>

        {/* HEALTHCARE ACCENT */}
        <div className="doctor-circle">
          <Stethoscope size={76} strokeWidth={1.5} aria-hidden="true" />
        </div>

        {/* FEATURE CARDS */}
        <div className="feature-grid">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  <Icon size={22} strokeWidth={2.5} />
                </div>

                <p>{item.text}</p>
              </div>
            );
          })}
        </div>

        {/* FOOTER */}
        <div className="login-footer">
          <div className="footer-pulse">
            <span></span>
          </div>

          <p>
            © 2026 NAVIRA HEALTH MULTISPECIALITY CLINIC.
            Authorised staff only.
          </p>
        </div>

      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="login-right">

        <div className="login-card">

          <div className="card-indicator"></div>

          <h1>Sign in</h1>

          <p className="login-subtitle">
            Use your hospital User ID and password.
          </p>

          <form onSubmit={handleSubmit}>

            {/* USER ID */}
            <div className="form-group">
              <label htmlFor="userId">User ID</label>

              <div className="input-wrapper">
                <UserRound size={20} />

                <input
                  id="userId"
                  type="text"
                  placeholder="Enter your User ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="input-wrapper">
                <LockKeyhole size={20} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="login-success" role="status">
                {success}
              </div>
            )}

            {/* SIGN IN BUTTON */}
            <button
              type="submit"
              className="sign-in-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <div className="login-help">
            Trouble signing in? Contact the IT department.
          </div>

        </div>

      </section>

    </div>
  );
}
