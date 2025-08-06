import React, { useState } from "react";
import "../Styles/Login.css";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";

const LoginForm = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ This was missing
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  if (!loginData.email || !loginData.password) {
    setMessage("❌ Please fill in both fields.");
    return;
  }

  try {
    setLoading(true);

    // ✅ Check env variable
    console.log("🌐 API URL:", import.meta.env.VITE_API_URL);

    const res = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Login successful");
    } else {
      setMessage(`❌ ${data.message}`);
    }
  } catch (err) {
    setMessage("❌ Network error.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="left-panel">
          <h2>WELCOME BACK!</h2>
          <p>Enter your credentials to access your account.</p>
        </div>

        <div className="right-panel">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <FaEnvelope className="icon" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={loginData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
            {message && <p className="login-text">{message}</p>}
          </form>

          <p className="signup-text">
            Don’t have an account?{" "}
            <Link to="/signup"><span>Sign up</span></Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
