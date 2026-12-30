import React from "react";
import "./Auth.css";

export default function Auth({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          INFO<span>SOFT</span>
        </div>

        <div className="auth-left-content">
          <p>THE SOFTWARE WORLD, CONNECTED.</p>
          <h1>Discover the companies shaping tomorrow.</h1>
          <span>
            Explore leading software companies, technologies,
            locations and career opportunities in one place.
          </span>
        </div>

        <div className="auth-left-footer">
          © 2026 INFOSOFT
        </div>
      </div>

      <div className="auth-right">
        {children}
      </div>
    </div>
  );
}