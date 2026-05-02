import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./PoliceDashboard.css";
import WorkerList from "./WorkerApproval";

export default function PoliceDashboard() {
  const navigate = useNavigate();
  const police_logId = localStorage.getItem("police_logId");

  useEffect(() => {
    if (!police_logId) {
      navigate("/", { replace: true });
    }
  }, [police_logId, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <div className="police-dashboard">
      {/* Header */}
      <div className="dashboard-header d-flex justify-content-between align-items-center py-4 mb-4 text-white px-4">
        <div>
          <h2 className="fw-bold mb-0">Police Module</h2>
          <p className="mb-0">Worker Clearance Management System</p>
        </div>

        <button
          className="btn btn-outline-light fw-semibold"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Worker Management Section */}
      <div className="container">
        <div className="card shadow-lg border-0 rounded-4 mb-5">
          <div className="card-body p-4">
            <WorkerList />
          </div>
        </div>
      </div>
    </div>
  );
}
