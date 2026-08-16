import React from "react";
import UniversityLogo from "../common/UniversityLogo";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand-side">
          <div className="footer-logo">
            <UniversityLogo size={36} animated={false} showText={true} />
          </div>
          <p className="footer-subtext" style={{ marginTop: "1rem" }}>
            Official central communication & announcement board for Apex University.
            Encrypted, real-time broadcast network serving faculty, staff, and students.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <span className="footer-col-title">Campus Portals</span>
            <a href="#lms" className="footer-link">Virtual Learning (LMS)</a>
            <a href="#grades" className="footer-link">Student Record Portal</a>
            <a href="#library" className="footer-link">University Library & E-Journals</a>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Emergency & Support</span>
            <a href="#helpdesk" className="footer-link">IT Helpdesk Support</a>
            <a href="#security" className="footer-link">Campus Security & Health</a>
            <a href="#counseling" className="footer-link">Student Counseling Center</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-status-pill">
          <span className="status-dot-active" />
          <span>All Campus Telemetry Systems Operational</span>
        </div>
        <span className="footer-copyright">
          © 2026 Apex University. Powered by React, Three.js & Framer Motion.
        </span>
      </div>
    </footer>
  );
}
