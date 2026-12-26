
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import AdmissionEnquiry from "./AdmissionEnquiry";
import Admin from "./Admin";
import AdminLogin from "./Adminlogin";

// Protected Admin Route
function ProtectedAdmin() {
  const isLoggedIn =
    sessionStorage.getItem("madhav_admin_logged_in") === "true";

  return isLoggedIn ? <Admin /> : <Navigate to="/admin-login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/admission-enquiry"
          element={<AdmissionEnquiry />}
        />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={<ProtectedAdmin />}
        />

        <Route
          path="*"
          element={
            <div style={{
              textAlign: "center",
              padding: "80px 20px",
              fontFamily: "Arial"
            }}>
              <h1>404 - Page Not Found</h1>
              <a href="/" style={{ color: "#1766c2" }}>
                Back to Home
              </a>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
