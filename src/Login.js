import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./LoginPage.css";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [activeField, setActiveField] = useState(null); // email | password | null
  const [triggerShake, setTriggerShake] = useState(false);
  const containerRef = useRef(null);

  // 🟣 Flip animation (for show/hide password)
  useEffect(() => {
    if (showPassword) {
      containerRef.current.classList.add("flip");
      setTimeout(() => {
        containerRef.current.classList.remove("flip");
      }, 600);
    }
  }, [showPassword]);

  // 🔴 Shake animation (wrong credentials)
  const handleLogin = (e) => {
    e.preventDefault();
    setTriggerShake(true);
    containerRef.current.classList.add("shake");
    setTimeout(() => {
      containerRef.current.classList.remove("shake");
      setTriggerShake(false);
    }, 600);
  };

  return (
    <div className="login-container d-flex align-items-center justify-content-center">
      <div className="login-box shadow-lg rounded-4 overflow-hidden d-flex flex-md-row flex-column">
        {/* LEFT SIDE */}
        <div className="login-left d-flex align-items-center justify-content-center flex-column">
          <div
            className={`shape-container ${
              activeField === "email"
                ? "focus-email"
                : activeField === "password"
                ? "focus-password"
                : ""
            }`}
            ref={containerRef}
          >
            <div className="shape orange">
              <div className="eyes"><span></span><span></span></div>
              <div className="mouth smile"></div>
            </div>
            <div className="shape yellow">
              <div className="eyes small"><span></span></div>
              <div className="mouth line"></div>
            </div>
            <div className="shape black">
              <div className="eyes"><span></span><span></span></div>
            </div>
            <div className="shape purple">
              <div className="eyes tiny"><span></span><span></span></div>
              <div className="mouth dot"></div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right p-5 bg-white">
          <h3 className="fw-bold mb-3 text-center">Welcome back!</h3>
          <p className="text-muted text-center mb-4">Please enter your details</p>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                onFocus={() => setActiveField("email")}
                onBlur={() => setActiveField(null)}
                required
              />
            </div>

            <div className="mb-3 position-relative">
              <label className="form-label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter your password"
                onFocus={() => setActiveField("password")}
                onBlur={() => setActiveField(null)}
                required
              />
              <i
                className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} toggle-eye`}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="remember" />
                <label htmlFor="remember" className="form-check-label">
                  Remember for 30 days
                </label>
              </div>
              <a href="#" className="text-decoration-none small">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-dark w-100 mb-3 rounded-pill">
              Log in
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary w-100 mb-3 rounded-pill d-flex align-items-center justify-content-center gap-2"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                width="20"
              />
              Log in with Google
            </button>
          </form>

          <p className="text-center small mt-4">
            Don’t have an account? <a href="#">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
