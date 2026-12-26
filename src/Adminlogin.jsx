
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Temporary demo credentials
  const ADMIN_ID = "admin@madhavcollege.com";
  const ADMIN_PASSWORD = "Madhav@123";

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      adminId.trim() === ADMIN_ID &&
      password === ADMIN_PASSWORD
    ) {
      sessionStorage.setItem("madhav_admin_logged_in", "true");
      navigate("/admin", { replace: true });
    } else {
      setError("Invalid Admin ID or Password!");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      background: "linear-gradient(135deg,#eaf3ff,#d5e7fa)",
      fontFamily: "Arial, sans-serif"
    }}>

      <div style={{
        width: "100%",
        maxWidth: "420px",
        background: "white",
        padding: "35px",
        borderRadius: "16px",
        boxShadow: "0 12px 40px #17385e20"
      }}>

        <div style={{
          textAlign: "center",
          marginBottom: "28px"
        }}>
          <div style={{ fontSize: "45px" }}>🔐</div>

          <h2 style={{ color: "#173e69", marginBottom: "8px" }}>
            Admin Login
          </h2>

          <p style={{ color: "#8290a3", fontSize: "14px" }}>
            Madhav Science College
          </p>
        </div>

        <form onSubmit={handleLogin}>

          <label style={{ fontWeight: "600", fontSize: "14px" }}>
            Admin ID
          </label>

          <input
            type="text"
            value={adminId}
            onChange={(e) => {
              setAdminId(e.target.value);
              setError("");
            }}
            placeholder="Enter Admin ID"
            required
            style={inputStyle}
          />

          <label style={{ fontWeight: "600", fontSize: "14px" }}>
            Password
          </label>

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter Password"
              required
              style={{ ...inputStyle, paddingRight: "65px" }}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "12px",
                border: "none",
                background: "none",
                color: "#1766c2",
                cursor: "pointer"
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <p style={{
              color: "#d32f2f",
              fontSize: "13px",
              marginTop: "12px"
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "22px",
              border: "none",
              borderRadius: "8px",
              background: "#1766c2",
              color: "white",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer"
            }}
          >
            Login to Admin Panel →
          </button>

        </form>

        <div style={{ textAlign: "center", marginTop: "22px" }}>
          <Link
            to="/"
            style={{
              color: "#1766c2",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: "600"
            }}
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  marginTop: "9px",
  marginBottom: "20px",
  border: "1px solid #dce5ef",
  borderRadius: "7px",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box"
};
