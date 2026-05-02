import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminPanel.css";
import WorkersTable from "./WorkersTable";
import ViewUsers from "./ViewUsers";
import RegisterPolice from "./RegisterPolice";
import ViewPolice from "./ViewPolice";
import api from "../../api";
import ViewBookings from "./ViewBookings";
import AdminComplaints from "./AdminComplaints";
// import api from "../api";
// import WorkersTable from "../components/WorkersTable"; // Adjust path

function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [policeRefresh, setPoliceRefresh] = useState(false);
  const admin_logId = localStorage.getItem("admin_logId");
  const navigate = useNavigate();

  useEffect(() => {
    if (!admin_logId) {
      navigate("/");
    }
  }, [admin_logId, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/stats");
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-panel">
      {/* Sidebar - Same as before */}
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">
            <span className="logo-icon">🛠️</span>
            <span className="logo-text">WorkHub Admin</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-item ${activeTab === "users" ? "active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            👥 Users
          </button>
          <button
            className={`nav-item ${activeTab === "workers" ? "active" : ""}`}
            onClick={() => setActiveTab("workers")}
          >
            👷 Workers
          </button>
          <button
            className={`nav-item ${activeTab === "police" ? "active" : ""}`}
            onClick={() => setActiveTab("police")}
          >
            👥 Police
          </button>
          <button
            className={`nav-item ${activeTab === "jobs" ? "active" : ""}`}
            onClick={() => setActiveTab("jobs")}
          >
            🔖 Booking
          </button>
          {/* <button 
            className={`nav-item ${activeTab === "payments" ? "active" : ""}`}
            onClick={() => setActiveTab("payments")}
          >
            💳 Payments
          </button> */}
          <button
            className={`nav-item ${activeTab === "complaints" ? "active" : ""}`}
            onClick={() => setActiveTab("complaints")}
          >
            ⚙️ complaints
          </button>

          <button
            className="nav-item logout-btn mt-auto text-danger"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-2"></i> Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-header">
          <div className="header-left">
            <h1>
              {activeTab === "dashboard" && "Admin Dashboard"}
              {activeTab === "workers" && "Worker Management"}
              {activeTab === "users" && "User Management"}
              {activeTab === "jobs" && "Job Management"}
              {activeTab === "police" && "Police "}

              {/* {activeTab === "payments" && "Payment Management"} */}
              {activeTab === "complaints" && "complaints Settings"}
            </h1>
            <p>Manage your WorkHub platform</p>
          </div>
          <div className="header-right">
            {/* <div className="admin-search">
              <input type="text" placeholder="Search..." />
            </div> */}
            <div className="admin-profile">
              <span>Admin User</span>
              <div className="profile-avatar">A</div>
            </div>
          </div>
        </header>

        <div className="admin-content">
          {loading ? (
            <div className="loading-spinner">Loading...</div>
          ) : (
            <>
              {/* Dashboard Tab */}
              {activeTab === "dashboard" && (
                <div className="dashboard-tab">
                  <div className="stats-grid">
                    <div className="stat-card premium-card">
                      <div className="stat-icon-wrapper user-bg">
                        <div className="stat-icon">👥</div>
                      </div>
                      <div className="stat-info">
                        <h3>{stats.totalUsers || 0}</h3>
                        <p>Total Users</p>
                      </div>
                      <div className="card-progress">
                        <div className="progress-bar" style={{ width: "70%" }}></div>
                      </div>
                    </div>
                    <div className="stat-card premium-card">
                      <div className="stat-icon-wrapper worker-bg">
                        <div className="stat-icon">👷</div>
                      </div>
                      <div className="stat-info">
                        <h3>{stats.totalWorkers || 0}</h3>
                        <p>Verified Workers</p>
                      </div>
                      <div className="card-progress">
                        <div className="progress-bar" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                    <div className="stat-card premium-card">
                      <div className="stat-icon-wrapper booking-bg">
                        <div className="stat-icon">🔖</div>
                      </div>
                      <div className="stat-info">
                        <h3>{stats.totalBookings || 0}</h3>
                        <p>Total Bookings</p>
                      </div>
                      <div className="card-progress">
                        <div className="progress-bar" style={{ width: "60%" }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="quick-stats-row">
                    <div className="mini-stat">
                      <span className="dot active"></span>
                      <span>Active Jobs: <strong>{stats.activeBookings || 0}</strong></span>
                    </div>
                  </div>

                  <div className="recent-activity">
                    <div className="section-header">
                      <h3>Quick Actions</h3>
                      <p>Management shortcuts</p>
                    </div>
                    <div className="action-buttons-grid">
                      <button
                        className="action-card premium-action"
                        onClick={() => setActiveTab("workers")}
                      >
                        <div className="action-icon-box worker-box">👷</div>
                        <div className="action-text">
                          <h4>Manage Workers</h4>
                          <p>Approve or reject worker applications</p>
                        </div>
                        <div className="arrow-icon">→</div>
                      </button>
                      <button
                        className="action-card premium-action"
                        onClick={() => setActiveTab("users")}
                      >
                        <div className="action-icon-box user-box">👥</div>
                        <div className="action-text">
                          <h4>User Management</h4>
                          <p>Manage client accounts</p>
                        </div>
                        <div className="arrow-icon">→</div>
                      </button>
                      <button
                        className="action-card premium-action"
                        onClick={() => setActiveTab("jobs")}
                      >
                        <div className="action-icon-box job-box">💼</div>
                        <div className="action-text">
                          <h4>Job Listings</h4>
                          <p>Monitor active job postings</p>
                        </div>
                        <div className="arrow-icon">→</div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Workers Tab - Integrated WorkersTable */}
              {activeTab === "workers" && (
                <div className="workers-tab">
                  {/* <div className="tab-header">
                    <h2>Worker Verification & Management</h2>
                    <div className="tab-actions">
                      <button className="btn-primary" onClick={fetchDashboardData}>
                        Refresh Data
                      </button>
                    </div>
                  </div> */}

                  {/* Your existing WorkersTable component */}
                  <WorkersTable />
                </div>
              )}

              {/* Other tabs remain the same */}
              {activeTab === "users" && (
                <div className="users-tab">
                  {/* <div className="tab-header">
                    <h2>User Management</h2>
                    <div className="tab-actions">
                      <button className="btn-primary">Export Users</button>
                    </div>
                  </div> */}
                  <div className="placeholder-content">
                    {/* <p>User management interface will be implemented here.</p> */}
                    <ViewUsers />
                  </div>
                </div>
              )}
              {/* Other tabs remain the same */}
              {/* Police Tab */}
              {activeTab === "police" && (
                <div className="police-tab">
                  {/* Register Police Form */}
                  <RegisterPolice onRegisterSuccess={() => setPoliceRefresh((prev) => !prev)} />

                  <hr className="my-4" />

                  {/* View Police Table */}
                  <ViewPolice refreshTrigger={policeRefresh} />
                </div>
              )}
              {activeTab === "jobs" && (
                <div className="jobs-tab">
                  <div className="tab-header">
                    <h2>Job Management</h2>
                  </div>

                  <ViewBookings />
                </div>
              )}


              {/* {activeTab === "payments" && (
                <div className="payments-tab">
                  <div className="tab-header">
                    <h2>Payment Management</h2>
                    <div className="revenue-summary">
                      <div className="revenue-card">
                        <h3>Total Revenue</h3>
                        <p className="revenue-amount">${mockStats.totalRevenue}</p>
                      </div>
                      <div className="revenue-card">
                        <h3>This Month</h3>
                        <p className="revenue-amount">${mockStats.monthlyRevenue}</p>
                      </div>
                    </div>
                  </div>
                  <div className="placeholder-content">
                    <p>Payment transactions and revenue details will be shown here.</p>
                  </div>
                </div>
              )} */}

              {/* {activeTab === "settings" && (
                <div className="settings-tab">
                  <h2>Platform Settings</h2>
                  <div className="placeholder-content">
                    <p>Platform configuration settings will be available here.</p>
                  </div>
                </div>
              )} */}

              {activeTab === "complaints" && (
                <div className="complaints-tab">
                  <h2>All Complaints</h2>
                  <AdminComplaints />
                </div>
              )}

            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;