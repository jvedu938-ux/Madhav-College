
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import AdmissionEnquiry from "./AdmissionEnquiry";
import Admin from "./Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* College Home Page */}
        <Route path="/" element={<Home />} />

        {/* Student Enquiry and Admission Form */}
        <Route
          path="/admission-enquiry"
          element={<AdmissionEnquiry />}
        />

        {/* Separate Admin Dashboard */}
        <Route path="/admin" element={<Admin />} />

        {/* Page Not Found */}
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
