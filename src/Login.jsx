
import React, { useState } from "react";
import Auth from "./components/Auth";
import { loginUser } from "./utils/Auth";
import { Link, useNavigate } from "react-router";
export default function Login() {
    const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const result = loginUser(email, password);

    if (result.success) {
  navigate("/home");
} else {
  setError(result.message || "Invalid email or password.");
}
  };

  return (
    
    <Auth>
      <div className="auth-form">
        <p className="auth-eyebrow">WELCOME BACK</p>
        <h1>Login to INFOSOFT</h1>
        <p>Access your software company discovery platform.</p>

        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="auth-submit">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

        <Link to="/about" className="auth-back">Back to About</Link>
      </div>
    </Auth>
  );
}
