

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import BookWorker from "./BookWorker";
import BookingHistory from "./BookingHistory";
import UserComplaints from "./UserComplaints";
import api from "../../api";
import "./UserHome.css";

function UserHome() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("book");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const userLogId = localStorage.getItem("userLogId");

      if (!userLogId) {
        setMessage("❌ User not logged in. Please login again.");
        setLoading(false);
        return;
      }

      const response = await api.get(`/user/bylogiId/${userLogId}`);

      if (response.status === 200) {
        setUser(response.data);
      } else {
        setMessage("❌ Failed to fetch user data.");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Error loading user data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userLogId");
    localStorage.removeItem("userToken");
    window.location.href = "/";
  };

  const handleNavigateToProfile = () => {
    navigate("/user-profile");
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="user-home-container bg-light min-vh-100">

      {/* ========= HEADER ========= */}
      <header className="user-header bg-white shadow-sm py-3 border-bottom">
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-md-6">
              <div className="d-flex align-items-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png"
                  alt="Emblem"
                  className="header-logo me-3"
                />
                <div>
                  <h1 className="header-title mb-0">Government of Kerala</h1>
                  <p className="header-subtitle mb-0">കേരള സർക്കാർ</p>
                </div>
              </div>
            </div>

            {/* User Info + Dropdown */}
            {user && (
              <div className="col-md-6">
                <div className="d-flex align-items-center justify-content-end">
                  <div className="user-info text-end me-4">
                    <h6 className="user-name mb-0">
                      {user.firstName} {user.lastName}
                    </h6>
                    <small className="user-email text-muted">{user.email}</small>
                  </div>

                  <Dropdown>
                    <Dropdown.Toggle
                      variant="outline-primary"
                      className="user-dropdown-toggle rounded-pill px-4 py-2 fw-semibold border-2"
                    >
                      <i className="bi bi-person-circle me-2"></i> 
                      My Account
                      <i className="bi bi-chevron-down ms-2 small"></i>
                    </Dropdown.Toggle>

                    <Dropdown.Menu align="end" className="user-dropdown-menu shadow-lg border-0 z-3">
                      <Dropdown.Item 
                        onClick={handleNavigateToProfile}
                        className="user-dropdown-item py-3"
                      >
                        <div className="d-flex align-items-center">
                          <div className="dropdown-icon bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                            <i className="bi bi-person text-primary"></i>
                          </div>
                          <div>
                            <div className="fw-semibold">View Profile</div>
                            <small className="text-muted">Manage your personal information</small>
                          </div>
                        </div>
                      </Dropdown.Item>

                      {/* <Dropdown.Item className="user-dropdown-item py-3">
                        <div className="d-flex align-items-center">
                          <div className="dropdown-icon bg-info bg-opacity-10 rounded-circle p-2 me-3">
                            <i className="bi bi-gear text-info"></i>
                          </div>
                          <div>
                            <div className="fw-semibold">Settings</div>
                            <small className="text-muted">Customize your preferences</small>
                          </div>
                        </div>
                      </Dropdown.Item> */}

                      <Dropdown.Divider className="my-2" />

                      <Dropdown.Item 
                        onClick={handleLogout}
                        className="user-dropdown-item py-3 text-danger"
                      >
                        <div className="d-flex align-items-center">
                          <div className="dropdown-icon bg-danger bg-opacity-10 rounded-circle p-2 me-3">
                            <i className="bi bi-box-arrow-right text-danger"></i>
                          </div>
                          <div>
                            <div className="fw-semibold">Logout</div>
                            <small className="text-muted">Sign out from your account</small>
                          </div>
                        </div>
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ========= MAIN CONTENT ========= */}
      <main className="user-main-content">

        {/* Welcome Section */}
        <section className="welcome-section bg-primary text-white z-0">
          <div className="container-fluid px-4">
            <div className="row align-items-center py-5">
              <div className="col-lg-8">
                <h1 className="welcome-title mb-3">
                  Welcome back, {user?.firstName}! 👋
                </h1>
                <p className="welcome-subtitle mb-0 opacity-90">
                  Find trusted workers for your home service needs. Book, manage, and track all your service requests in one place.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <div className="welcome-stats bg-black bg-opacity-20 rounded-3 p-4 d-inline-block">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-house-check display-4 me-3 opacity-75"></i>
                    <div>
                      <h3 className="mb-0 fw-bold">Ready</h3>
                      <small className="opacity-90">To Serve You</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="navigation-section bg-white shadow-sm">
          <div className="container-fluid px-4">
            <div className="row">
              <div className="col-12">
                <div className="navigation-tabs">
                  <button
                    className={`nav-tab ${activeTab === "book" ? "nav-tab-active" : ""}`}
                    onClick={() => setActiveTab("book")}
                  >
                    <div className="nav-tab-icon">
                      <i className="bi bi-tools"></i>
                    </div>
                    <div className="nav-tab-content">
                      <div className="nav-tab-title">Book Worker</div>
                      <div className="nav-tab-subtitle">Find & hire professionals</div>
                    </div>
                  </button>

                  <button
                    className={`nav-tab ${activeTab === "history" ? "nav-tab-active" : ""}`}
                    onClick={() => setActiveTab("history")}
                  >
                    <div className="nav-tab-icon">
                      <i className="bi bi-clock-history"></i>
                    </div>
                    <div className="nav-tab-content">
                      <div className="nav-tab-title">Booking History</div>
                      <div className="nav-tab-subtitle">View past services</div>
                    </div>
                  </button>

                  <button
                    className={`nav-tab ${activeTab === "complaints" ? "nav-tab-active" : ""}`}
                    onClick={() => setActiveTab("complaints")}
                  >
                    <div className="nav-tab-icon">
                      <i className="bi bi-flag-fill"></i>
                    </div>
                    <div className="nav-tab-content">
                      <div className="nav-tab-title">Complaints</div>
                      <div className="nav-tab-subtitle">Manage your feedback</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alert Messages */}
        {message && (
          <div className="container-fluid px-4 mt-4">
            <div className={`alert ${message.includes("❌") ? "alert-danger" : "alert-success"} alert-modern`}>
              <div className="d-flex align-items-center">
                <i className={`bi ${message.includes("❌") ? "bi-exclamation-triangle" : "bi-check-circle"} me-3 fs-5`}></i>
                <div className="flex-grow-1">{message}</div>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setMessage("")}
                ></button>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content */}
        <section className="tab-content-section py-5">
          <div className="container-fluid px-4">
            {activeTab === "book" && (
              <BookWorker user={user} onMessage={setMessage} />
            )}

            {activeTab === "history" && (
              <BookingHistory user={user} onMessage={setMessage} />
            )}

            {activeTab === "complaints" && (
              <UserComplaints user={user} onMessage={setMessage} />
            )}
          </div>
        </section>
      </main>

      {/* ========= FOOTER ========= */}
      <footer className="user-footer bg-dark text-white py-4 mt-5">
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0">
                © {new Date().getFullYear()} Kerala Government Services Portal
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <small className="opacity-75">
                Empowering citizens through digital services
              </small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default UserHome;