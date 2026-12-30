
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "./api";
export default function AdmissionEnquiry() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [student, setStudent] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "",
    message: ""
  });

  const [admission, setAdmission] = useState({
    fatherName: "",
    dob: "",
    gender: "",
    percentage12th: "",
    address: ""
  });

  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const updateStudent = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const updateAdmission = (e) => {
    setAdmission({
      ...admission,
      [e.target.name]: e.target.value
    });
  };

  // Save Enquiry to Backend
  const saveEnquiry = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/enquiries`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(student)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Enquiry submission failed."
        );
      }

      setStep(2);
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    } catch (err) {
      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Save Admission to Backend
  const saveAdmission = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const admissionData = {
        fullName: student.fullName,
        phone: student.phone,
        email: student.email,
        course: student.course,
        fatherName: admission.fatherName,
        dob: admission.dob,
        gender: admission.gender,
        percentage12th: Number(admission.percentage12th),
        address: admission.address
      };

      const response = await fetch(
        `${API_BASE_URL}/api/admissions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(admissionData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Admission submission failed."
        );
      }

      setSuccess(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    } catch (err) {
      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const styles = `
    * {
      box-sizing: border-box;
    }

    .ae-page {
      min-height: 100vh;
      background: #f3f7fc;
      font-family: Arial, sans-serif;
      color: #26364b;
      padding-bottom: 50px;
    }

    .ae-navbar {
      background: white;
      padding: 17px 7%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 3px 15px #0000000c;
    }

    .ae-logo {
      font-size: 21px;
      font-weight: 800;
      color: #1455a4;
      text-decoration: none;
    }

    .ae-back {
      color: #1766c2;
      font-weight: 700;
      text-decoration: none;
    }

    .ae-banner {
      background: linear-gradient(120deg, #104477, #247bd0);
      color: white;
      padding: 48px 20px;
      text-align: center;
    }

    .ae-banner h1 {
      margin: 0 0 12px;
      font-size: 34px;
    }

    .ae-banner p {
      margin: 0;
      color: #e1efff;
      line-height: 1.6;
    }

    .ae-container {
      width: min(760px, 92%);
      margin: -25px auto 0;
      position: relative;
    }

    .ae-card {
      background: white;
      border-radius: 15px;
      padding: 35px;
      box-shadow: 0 12px 35px #173d6815;
    }

    .ae-progress {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 30px;
    }

    .ae-step {
      width: 35px;
      height: 35px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: #e8eef7;
      color: #64748b;
      font-weight: 700;
    }

    .ae-step.active {
      background: #1766c2;
      color: white;
    }

    .ae-line {
      width: 65px;
      height: 3px;
      background: #e8eef7;
    }

    .ae-line.active {
      background: #1766c2;
    }

    .ae-card h2 {
      color: #174d86;
      margin: 0 0 9px;
      font-size: 25px;
    }

    .ae-subtitle {
      color: #77869a;
      margin-bottom: 25px;
      line-height: 1.6;
    }

    .ae-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 19px;
    }

    .ae-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .ae-field.full {
      grid-column: 1 / -1;
    }

    .ae-field label {
      font-size: 14px;
      font-weight: 700;
      color: #344b65;
    }

    .ae-field input,
    .ae-field select,
    .ae-field textarea {
      width: 100%;
      padding: 13px 14px;
      border: 1px solid #dce5ef;
      border-radius: 7px;
      outline: none;
      font-size: 14px;
      font-family: inherit;
      background: white;
      color: #26364b;
    }

    .ae-field input:focus,
    .ae-field select:focus,
    .ae-field textarea:focus {
      border-color: #1766c2;
      box-shadow: 0 0 0 3px #1766c21a;
    }

    .ae-field textarea {
      resize: vertical;
      min-height: 100px;
    }

    .ae-actions {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      margin-top: 27px;
    }

    .ae-btn {
      border: 0;
      border-radius: 7px;
      padding: 14px 23px;
      background: #1766c2;
      color: white;
      font-weight: 700;
      cursor: pointer;
      font-size: 14px;
    }

    .ae-btn:hover {
      background: #104b91;
    }

    .ae-btn:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .ae-btn.secondary {
      background: #eaf1f9;
      color: #24527f;
    }

    .ae-success {
      text-align: center;
      padding: 35px 10px;
    }

    .ae-success-icon {
      width: 75px;
      height: 75px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: #e1f6e9;
      color: #16834a;
      font-size: 38px;
      margin: 0 auto 20px;
    }

    .ae-success p {
      color: #718096;
      line-height: 1.7;
    }

    .ae-error {
      color: #dc2626;
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 7px;
      padding: 12px;
      margin-bottom: 20px;
      font-size: 14px;
    }

    .ae-footer {
      text-align: center;
      margin-top: 28px;
      color: #8190a3;
      font-size: 13px;
    }

    @media(max-width: 600px) {
      .ae-card {
        padding: 23px 17px;
      }

      .ae-grid {
        grid-template-columns: 1fr;
      }

      .ae-field.full {
        grid-column: auto;
      }

      .ae-banner {
        padding: 40px 17px;
      }

      .ae-banner h1 {
        font-size: 27px;
      }

      .ae-card h2 {
        font-size: 22px;
      }

      .ae-actions {
        flex-direction: column;
      }

      .ae-btn {
        width: 100%;
      }

      .ae-navbar {
        padding: 16px 5%;
      }

      .ae-logo {
        font-size: 17px;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      <div className="ae-page">

        <nav className="ae-navbar">
          <Link to="/" className="ae-logo">
            MADHAV COLLEGE
          </Link>

          <Link to="/" className="ae-back">
            ← Back to Home
          </Link>
        </nav>

        <section className="ae-banner">
          <h1>Admission & Enquiry</h1>
          <p>
            Take the first step towards your bright future.
          </p>
        </section>

        <div className="ae-container">
          <div className="ae-card">

            {success ? (
              <div className="ae-success">

                <div className="ae-success-icon">
                  ✓
                </div>

                <h2>
                  Application Submitted Successfully!
                </h2>

                <p>
                  Thank you for choosing Madhav College.
                  Your enquiry and admission details have
                  been submitted.
                  Your application status is Pending.
                </p>

                <button
                  className="ae-btn"
                  onClick={() => navigate("/")}
                >
                  Back to Home
                </button>

              </div>
            ) : (
              <>

                <div className="ae-progress">
                  <div className={`ae-step ${step === 1 ? "active" : ""}`}>
                    1
                  </div>

                  <div className={`ae-line ${step === 2 ? "active" : ""}`}></div>

                  <div className={`ae-step ${step === 2 ? "active" : ""}`}>
                    2
                  </div>
                </div>

                {error && (
                  <p className="ae-error" role="alert">
                    {error}
                  </p>
                )}

                {step === 1 ? (
                  <>

                    <h2>Student Enquiry Form</h2>

                    <p className="ae-subtitle">
                      Please provide your basic details and course interest.
                    </p>

                    <form onSubmit={saveEnquiry}>
                      <div className="ae-grid">

                        <div className="ae-field full">
                          <label>Student Full Name *</label>

                          <input
                            type="text"
                            name="fullName"
                            value={student.fullName}
                            onChange={updateStudent}
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

                        <div className="ae-field">
                          <label>Mobile Number *</label>

                          <input
                            type="tel"
                            name="phone"
                            value={student.phone}
                            onChange={updateStudent}
                            placeholder="10 digit mobile number"
                            pattern="[0-9]{10}"
                            maxLength="10"
                            required
                          />
                        </div>

                        <div className="ae-field">
                          <label>Email Address *</label>

                          <input
                            type="email"
                            name="email"
                            value={student.email}
                            onChange={updateStudent}
                            placeholder="Enter email address"
                            required
                          />
                        </div>

                        <div className="ae-field full">
                          <label>Select Course *</label>

                          <select
                            name="course"
                            value={student.course}
                            onChange={updateStudent}
                            required
                          >
                            <option value="">
                              Choose your course
                            </option>

                            <option>B.Sc. Computer Science</option>
                            <option>BCA</option>
                            <option>B.Com</option>
                            <option>M.Sc. Computer Science</option>
                            <option>Other</option>
                          </select>
                        </div>

                        <div className="ae-field full">
                          <label>Your Message</label>

                          <textarea
                            name="message"
                            value={student.message}
                            onChange={updateStudent}
                            placeholder="Write your enquiry..."
                          />
                        </div>

                      </div>

                      <div className="ae-actions">

                        <button
                          type="button"
                          className="ae-btn secondary"
                          onClick={() => navigate("/")}
                          disabled={submitting}
                        >
                          Cancel
                        </button>

                        <button
                          type="submit"
                          className="ae-btn"
                          disabled={submitting}
                        >
                          {submitting
                            ? "Submitting..."
                            : "Submit Enquiry & Continue →"}
                        </button>

                      </div>
                    </form>

                  </>
                ) : (
                  <>

                    <h2>Admission Details</h2>

                    <p className="ae-subtitle">
                      Complete your admission information.
                    </p>

                    <form onSubmit={saveAdmission}>
                      <div className="ae-grid">

                        <div className="ae-field full">
                          <label>Father's Name *</label>

                          <input
                            type="text"
                            name="fatherName"
                            value={admission.fatherName}
                            onChange={updateAdmission}
                            placeholder="Enter father's name"
                            required
                          />
                        </div>

                        <div className="ae-field">
                          <label>Date of Birth *</label>

                          <input
                            type="date"
                            name="dob"
                            value={admission.dob}
                            onChange={updateAdmission}
                            required
                          />
                        </div>

                        <div className="ae-field">
                          <label>Gender *</label>

                          <select
                            name="gender"
                            value={admission.gender}
                            onChange={updateAdmission}
                            required
                          >
                            <option value="">
                              Select gender
                            </option>

                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                            <option>Prefer not to say</option>
                          </select>
                        </div>

                        <div className="ae-field">
                          <label>12th Percentage *</label>

                          <input
                            type="number"
                            name="percentage12th"
                            value={admission.percentage12th}
                            onChange={updateAdmission}
                            placeholder="Enter percentage"
                            min="0"
                            max="100"
                            step="0.01"
                            required
                          />
                        </div>

                        <div className="ae-field full">
                          <label>Full Address *</label>

                          <textarea
                            name="address"
                            value={admission.address}
                            onChange={updateAdmission}
                            placeholder="Enter your complete address"
                            required
                          />
                        </div>

                      </div>

                      <div className="ae-actions">

                        <button
                          type="button"
                          className="ae-btn secondary"
                          onClick={() => {
                            setError("");
                            setStep(1);
                          }}
                          disabled={submitting}
                        >
                          ← Back
                        </button>

                        <button
                          type="submit"
                          className="ae-btn"
                          disabled={submitting}
                        >
                          {submitting
                            ? "Submitting..."
                            : "Submit Admission Form ✓"}
                        </button>

                      </div>
                    </form>

                  </>
                )}

              </>
            )}

          </div>

          <div className="ae-footer">
            © {new Date().getFullYear()} Madhav College | All Rights Reserved
          </div>

        </div>
      </div>
    </>
  );
}
