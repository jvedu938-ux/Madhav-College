
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "./api";

const API_URL = `${API_BASE_URL}/api`;

export default function Admin() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Admin logout
  const handleLogout = () => {
    sessionStorage.removeItem("madhav_admin_logged_in");
    navigate("/admin-login", { replace: true });
  };

  // Fetch data from MongoDB through backend
  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [enquiryResponse, admissionResponse] = await Promise.all([
        fetch(`${API_URL}/enquiries`),
        fetch(`${API_URL}/admissions`)
      ]);

      if (!enquiryResponse.ok || !admissionResponse.ok) {
        throw new Error("Unable to load student data.");
      }

      const enquiryResult = await enquiryResponse.json();
      const admissionResult = await admissionResponse.json();

      if (!enquiryResult.success || !admissionResult.success) {
        throw new Error("Backend could not return student data.");
      }

      setEnquiries(enquiryResult.data || []);
      setAdmissions(admissionResult.data || []);

    } catch (err) {
      console.error("Loading Error:", err);
      setError(
        err.message || "Backend connection failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Update admission status in MongoDB
  const updateStatus = async (id, status) => {
    if (!id) {
      setError("Application ID is missing.");
      return;
    }

    setUpdatingId(id);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/admissions/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Status update failed.");
      }

      // Update UI using the updated MongoDB record
      setAdmissions((previous) =>
        previous.map((item) =>
          item._id === id ? result.data : item
        )
      );

    } catch (err) {
      console.error("Status Update Error:", err);
      setError(err.message || "Unable to update application status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Dashboard counts
  const approved = admissions.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejected = admissions.filter(
    (item) => item.status === "Rejected"
  ).length;

  const pending = admissions.filter(
    (item) => !item.status || item.status === "Pending"
  ).length;

  // Search enquiries
  const filteredEnquiries = useMemo(() => {
    const q = search.toLowerCase();

    return enquiries.filter((item) =>
      [
        item.fullName,
        item.phone,
        item.email,
        item.course
      ].some((value) =>
        String(value || "").toLowerCase().includes(q)
      )
    );
  }, [enquiries, search]);

  // Search admissions
  const filteredAdmissions = useMemo(() => {
    const q = search.toLowerCase();

    return admissions.filter((item) =>
      [
        item.fullName,
        item.fatherName,
        item.phone,
        item.email,
        item.course,
        item.status
      ].some((value) =>
        String(value || "").toLowerCase().includes(q)
      )
    );
  }, [admissions, search]);

  const menu = [
    { id: "dashboard", icon: "▦", label: "Dashboard" },
    { id: "enquiries", icon: "✉", label: "Student Enquiries" },
    { id: "admissions", icon: "🎓", label: "Admission Applications" }
  ];

  const getDate = (item) => {
    if (item.date) return item.date;

    if (item.createdAt) {
      return new Date(item.createdAt).toLocaleDateString("en-IN");
    }

    return "—";
  };

  const getStatusClass = (status) => {
    if (status === "Approved") return "ad-approved";
    if (status === "Rejected") return "ad-rejected";
    return "ad-pending";
  };

  const styles = `
    * { box-sizing: border-box; }

    .ad-wrap {
      min-height: 100vh;
      display: flex;
      background: #f3f6fb;
      font-family: Arial, sans-serif;
      color: #26364b;
    }

    .ad-sidebar {
      width: 255px;
      background: #102f53;
      color: white;
      min-height: 100vh;
      padding: 25px 17px;
      flex-shrink: 0;
    }

    .ad-brand {
      font-size: 21px;
      font-weight: 800;
      padding: 8px 12px 28px;
    }

    .ad-brand small {
      display: block;
      font-size: 10px;
      letter-spacing: 2px;
      color: #9fc7f1;
      margin-top: 7px;
    }

    .ad-menu-title {
      color: #8faecc;
      font-size: 11px;
      letter-spacing: 1.5px;
      padding: 15px 12px 10px;
    }

    .ad-nav {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 14px 13px;
      margin: 5px 0;
      border: 0;
      border-radius: 8px;
      color: #dce9f8;
      background: transparent;
      text-align: left;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }

    .ad-nav:hover,
    .ad-nav.active {
      background: #24588c;
      color: white;
    }

    .ad-nav span:first-child {
      font-size: 19px;
      width: 22px;
    }

    .ad-side-bottom {
      margin-top: 35px;
      border-top: 1px solid #ffffff20;
      padding-top: 18px;
    }

    .ad-main { flex: 1; min-width: 0; }

    .ad-topbar {
      min-height: 75px;
      background: white;
      padding: 15px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 12px #00000008;
      gap: 15px;
    }

    .ad-topbar h2 {
      margin: 0;
      color: #173e69;
      font-size: 21px;
    }

    .ad-topbar p {
      margin: 5px 0 0;
      color: #8a98aa;
      font-size: 12px;
    }

    .ad-admin {
      font-size: 13px;
      font-weight: 700;
      color: #24588c;
    }

    .ad-content { padding: 30px; }

    .ad-welcome { margin-bottom: 25px; }

    .ad-welcome h1 {
      color: #173e69;
      font-size: 25px;
      margin: 0 0 8px;
    }

    .ad-welcome p {
      color: #8190a3;
      margin: 0;
      font-size: 14px;
    }

    .ad-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 17px;
      margin-bottom: 28px;
    }

    .ad-stat {
      background: white;
      border-radius: 12px;
      padding: 22px;
      border: 1px solid #e9eff6;
      box-shadow: 0 3px 12px #183d6410;
    }

    .ad-stat-icon {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      background: #eaf3ff;
      border-radius: 10px;
      font-size: 21px;
    }

    .ad-stat h3 {
      font-size: 27px;
      margin: 17px 0 5px;
      color: #173e69;
    }

    .ad-stat p {
      margin: 0;
      color: #8492a4;
      font-size: 13px;
    }

    .ad-panel {
      background: white;
      border: 1px solid #e8eef5;
      border-radius: 12px;
      padding: 22px;
      box-shadow: 0 3px 12px #183d6408;
      margin-bottom: 23px;
    }

    .ad-panel-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }

    .ad-panel-head h3 {
      margin: 0;
      color: #173e69;
      font-size: 18px;
    }

    .ad-search {
      padding: 11px 14px;
      border: 1px solid #dce5ef;
      border-radius: 7px;
      outline: none;
      width: min(270px, 100%);
      font-size: 13px;
    }

    .ad-search:focus { border-color: #1766c2; }

    .ad-table-wrap {
      width: 100%;
      overflow-x: auto;
    }

    .ad-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 720px;
    }

    .ad-table th {
      background: #f5f8fc;
      color: #6c7e94;
      font-size: 12px;
      text-align: left;
      padding: 14px;
      white-space: nowrap;
    }

    .ad-table td {
      padding: 14px;
      border-bottom: 1px solid #edf1f6;
      font-size: 13px;
      color: #465a70;
      vertical-align: middle;
    }

    .ad-table tr:last-child td { border-bottom: 0; }

    .ad-status {
      display: inline-block;
      padding: 6px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }

    .ad-pending { background: #fff4d9; color: #a46b00; }
    .ad-approved { background: #def7e8; color: #16834a; }
    .ad-rejected { background: #ffe4e4; color: #c23b3b; }

    .ad-action {
      padding: 8px 11px;
      border: 0;
      border-radius: 6px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 700;
      margin: 3px;
    }

    .ad-action:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    .ad-approve { background: #def7e8; color: #16834a; }
    .ad-reject { background: #ffe4e4; color: #c23b3b; }
    .ad-view { background: #eaf3ff; color: #1766c2; }

    .ad-empty {
      text-align: center;
      padding: 35px 10px;
      color: #91a0b1;
    }

    .ad-mobile-menu {
      display: none;
      border: 0;
      background: #eaf3ff;
      color: #1455a4;
      padding: 9px 12px;
      border-radius: 7px;
      font-size: 20px;
    }

    .ad-logout {
      background: #ffe4e4;
      color: #c23b3b;
      border: 0;
      padding: 10px 16px;
      border-radius: 7px;
      font-weight: 700;
      cursor: pointer;
    }

    .ad-error {
      background: #fff0f0;
      border: 1px solid #ffcaca;
      color: #b42318;
      border-radius: 8px;
      padding: 13px 16px;
      margin-bottom: 20px;
      font-size: 13px;
    }

    .ad-loading {
      text-align: center;
      padding: 40px;
      color: #1766c2;
      font-weight: 600;
    }

    .ad-refresh {
      background: #eaf3ff;
      color: #1766c2;
      border: 0;
      padding: 10px 14px;
      border-radius: 7px;
      font-weight: 700;
      cursor: pointer;
    }

    @media(max-width:1050px) {
      .ad-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media(max-width:750px) {
      .ad-sidebar {
        position: fixed;
        z-index: 20;
        top: 0;
        left: -270px;
        width: 255px;
        transition: .25s;
      }

      .ad-sidebar.open { left: 0; }
      .ad-mobile-menu { display: block; }
      .ad-topbar { padding: 14px 17px; }
      .ad-content { padding: 20px 15px; }
      .ad-topbar h2 { font-size: 17px; }
    }

    @media(max-width:450px) {
      .ad-stats {
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .ad-stat { padding: 15px; }
      .ad-stat h3 { font-size: 23px; }
      .ad-stat p { font-size: 11px; }
      .ad-panel { padding: 15px; }
      .ad-admin { display: none; }
      .ad-logout { padding: 9px 11px; font-size: 12px; }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      <div className="ad-wrap">

        {/* Sidebar */}
        <aside className={`ad-sidebar ${sidebarOpen ? "open" : ""}`}>

          <div className="ad-brand">
            MADHAV COLLEGE
            <small>ADMINISTRATION PANEL</small>
          </div>

          <div className="ad-menu-title">MAIN MENU</div>

          {menu.map((item) => (
            <button
              key={item.id}
              className={`ad-nav ${
                activeTab === item.id ? "active" : ""
              }`}
              onClick={() => {
                setActiveTab(item.id);
                setSearch("");
                setSidebarOpen(false);
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}

          <div className="ad-side-bottom">
            <Link to="/" className="ad-nav">
              <span>←</span> Back to Website
            </Link>
          </div>

        </aside>

        {/* Main Content */}
        <main className="ad-main">

          <header className="ad-topbar">

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 13
            }}>

              <button
                className="ad-mobile-menu"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                ☰
              </button>

              <div>
                <h2>
                  {menu.find(
                    (item) => item.id === activeTab
                  )?.label}
                </h2>

                <p>Madhav College Management System</p>
              </div>

            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 15
            }}>

              <div className="ad-admin">Administrator</div>

              <button
                className="ad-refresh"
                onClick={loadData}
                disabled={loading}
              >
                ↻ Refresh
              </button>

              <button
                className="ad-logout"
                onClick={handleLogout}
              >
                Logout ↗
              </button>

            </div>

          </header>

          <div className="ad-content">

            {error && (
              <div className="ad-error">
                {error}
                <button
                  className="ad-action ad-view"
                  onClick={loadData}
                >
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="ad-panel ad-loading">
                Loading data from MongoDB...
              </div>
            ) : (
              <>

                {/* Dashboard */}
                {activeTab === "dashboard" && (
                  <>

                    <div className="ad-welcome">
                      <h1>Welcome to Admin Dashboard</h1>
                      <p>
                        Manage student enquiries and admission applications.
                      </p>
                    </div>

                    <div className="ad-stats">

                      <div className="ad-stat">
                        <div className="ad-stat-icon">✉️</div>
                        <h3>{enquiries.length}</h3>
                        <p>Total Enquiries</p>
                      </div>

                      <div className="ad-stat">
                        <div className="ad-stat-icon">🎓</div>
                        <h3>{admissions.length}</h3>
                        <p>Total Applications</p>
                      </div>

                      <div className="ad-stat">
                        <div className="ad-stat-icon">⏳</div>
                        <h3>{pending}</h3>
                        <p>Pending Applications</p>
                      </div>

                      <div className="ad-stat">
                        <div className="ad-stat-icon">✓</div>
                        <h3>{approved}</h3>
                        <p>Approved Applications</p>
                      </div>

                    </div>

                    <div className="ad-panel">

                      <div className="ad-panel-head">
                        <h3>Recent Admission Applications</h3>

                        <button
                          className="ad-action ad-view"
                          onClick={() => setActiveTab("admissions")}
                        >
                          View All →
                        </button>
                      </div>

                      <div className="ad-table-wrap">
                        <table className="ad-table">

                          <thead>
                            <tr>
                              <th>Student Name</th>
                              <th>Phone</th>
                              <th>Course</th>
                              <th>Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>

                          <tbody>
                            {admissions.length === 0 ? (
                              <tr>
                                <td colSpan="5">
                                  <div className="ad-empty">
                                    No applications received yet.
                                  </div>
                                </td>
                              </tr>
                            ) : (
                              admissions.slice(0, 5).map((item) => (
                                <tr key={item._id}>
                                  <td>{item.fullName}</td>
                                  <td>{item.phone}</td>
                                  <td>{item.course}</td>
                                  <td>{getDate(item)}</td>
                                  <td>
                                    <span className={`ad-status ${
                                      getStatusClass(item.status)
                                    }`}>
                                      {item.status || "Pending"}
                                    </span>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>

                        </table>
                      </div>

                    </div>

                  </>
                )}

                {/* Enquiries */}
                {activeTab === "enquiries" && (
                  <div className="ad-panel">

                    <div className="ad-panel-head">
                      <h3>
                        Student Enquiries ({enquiries.length})
                      </h3>

                      <input
                        className="ad-search"
                        placeholder="Search student, phone, course..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>

                    <div className="ad-table-wrap">
                      <table className="ad-table">

                        <thead>
                          <tr>
                            <th>Student Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Message</th>
                            <th>Date</th>
                          </tr>
                        </thead>

                        <tbody>
                          {filteredEnquiries.length === 0 ? (
                            <tr>
                              <td colSpan="6">
                                <div className="ad-empty">
                                  No enquiries found.
                                </div>
                              </td>
                            </tr>
                          ) : (
                            filteredEnquiries.map((item) => (
                              <tr key={item._id}>
                                <td>{item.fullName}</td>
                                <td>{item.phone}</td>
                                <td>{item.email}</td>
                                <td>{item.course}</td>
                                <td>{item.message || "—"}</td>
                                <td>{getDate(item)}</td>
                              </tr>
                            ))
                          )}
                        </tbody>

                      </table>
                    </div>

                  </div>
                )}

                {/* Admissions */}
                {activeTab === "admissions" && (
                  <div className="ad-panel">

                    <div className="ad-panel-head">
                      <h3>
                        Admission Applications ({admissions.length})
                      </h3>

                      <input
                        className="ad-search"
                        placeholder="Search student, phone, course..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>

                    <div className="ad-table-wrap">
                      <table className="ad-table">

                        <thead>
                          <tr>
                            <th>Student Name</th>
                            <th>Father's Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>12th %</th>
                            <th>Gender</th>
                            <th>DOB</th>
                            <th>Address</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>

                        <tbody>
                          {filteredAdmissions.length === 0 ? (
                            <tr>
                              <td colSpan="11">
                                <div className="ad-empty">
                                  No admission applications found.
                                </div>
                              </td>
                            </tr>
                          ) : (
                            filteredAdmissions.map((item) => (
                              <tr key={item._id}>
                                <td>{item.fullName}</td>
                                <td>{item.fatherName || "—"}</td>
                                <td>{item.phone}</td>
                                <td>{item.email}</td>
                                <td>{item.course}</td>
                                <td>
                                  {item.percentage12th != null
                                    ? `${item.percentage12th}%`
                                    : "—"}
                                </td>
                                <td>{item.gender || "—"}</td>
                                <td>{item.dob || "—"}</td>
                                <td>{item.address || "—"}</td>

                                <td>
                                  <span className={`ad-status ${
                                    getStatusClass(item.status)
                                  }`}>
                                    {item.status || "Pending"}
                                  </span>
                                </td>

                                <td>
                                  <button
                                    className="ad-action ad-approve"
                                    disabled={updatingId === item._id}
                                    onClick={() =>
                                      updateStatus(item._id, "Approved")
                                    }
                                  >
                                    {updatingId === item._id
                                      ? "Saving..."
                                      : "Approve"}
                                  </button>

                                  <button
                                    className="ad-action ad-reject"
                                    disabled={updatingId === item._id}
                                    onClick={() =>
                                      updateStatus(item._id, "Rejected")
                                    }
                                  >
                                    Reject
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>

                      </table>
                    </div>

                  </div>
                )}

              </>
            )}

            <p style={{
              textAlign: "center",
              color: "#91a0b1",
              fontSize: 12,
              marginTop: 30
            }}>
              © {new Date().getFullYear()} Madhav College Admin Dashboard
            </p>

          </div>

        </main>

      </div>
    </>
  );
}
