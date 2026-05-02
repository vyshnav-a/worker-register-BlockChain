
import React, { useEffect, useState } from "react";
import api from "../../api";

export default function WorkerDetails() {
  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const id = localStorage.getItem("workerID");

  const fetchWorkerProfile = async () => {
    if (!id) {
      console.log("workerID missing – skipping API call");
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get(`/workers/profile/${id}`);
      setWorker(data);

      if (!data.location) {
        data.location = { name: "", latitude: "", longitude: "" };
      }
    } catch (err) {
      console.error("Fetch worker error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchWorkerProfile();
    } else {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container-fluid py-4 bg-light min-vh-100">
        <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="container-fluid py-4 bg-light min-vh-100">
        <div className="alert alert-danger text-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Failed to load worker details. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <nav aria-label="breadcrumb" className="bg-white rounded-3 shadow-sm p-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="/WorkerProfile" className="text-decoration-none">Home</a>
              </li>
              {/* <li className="breadcrumb-item">Worker</li> */}
              <li className="breadcrumb-item active text-primary" aria-current="page">Complete Profile</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-xxl-10 col-xl-12">
          {/* Header Card */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body text-center py-5">
              <div className="row align-items-center">
                <div className="col-md-3 text-center">
                  <img
                    src={worker.image ? `http://localhost:8000/uploads/${worker.image}` : "/default-avatar.png"}
                    alt="Worker"
                    className="rounded-circle border border-4 border-white shadow"
                    width="140"
                    height="140"
                  />
                </div>
                <div className="col-md-6 text-md-start text-center mt-3 mt-md-0">
                  <h1 className="fw-bold text-primary mb-2">{worker.name || "Not Provided"}</h1>
                  <p className="fs-5 text-muted mb-2">{worker.jobTitle || "Professional Worker"}</p>
                  <span className={`badge bg-success" } fs-6 px-3 py-2`}>
                    <i className="bi bi-shield-check me-1"></i>
                     Verified Worker
                  </span>
                </div>
                <div className="col-md-3 text-md-end text-center mt-3 mt-md-0">
                  <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block">
                    <i className="bi bi-person-badge display-4 text-primary"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {/* Personal Information */}
            <div className="col-xl-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-primary text-white py-3">
                  <h5 className="card-title mb-0 fw-semibold">
                    <i className="bi bi-person-vcard me-2"></i>
                    Personal Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {"name" in worker && worker.name && (
                      <div className="col-sm-6">
                        <label className="form-label text-muted small mb-1">Full Name</label>
                        <div className="fw-semibold">{worker.name}</div>
                      </div>
                    )}
                    {"jobTitle" in worker && worker.jobTitle && (
                      <div className="col-sm-6">
                        <label className="form-label text-muted small mb-1">Job Title</label>
                        <div className="fw-semibold">{worker.jobTitle}</div>
                      </div>
                    )}
                    {"gender" in worker && worker.gender && (
                      <div className="col-sm-6">
                        <label className="form-label text-muted small mb-1">Gender</label>
                        <div className="fw-semibold">{worker.gender}</div>
                      </div>
                    )}
                    {"experience" in worker && worker.experience && (
                      <div className="col-sm-6">
                        <label className="form-label text-muted small mb-1">Experience</label>
                        <div className="fw-semibold">{worker.experience}</div>
                      </div>
                    )}
                    {"skill" in worker && worker.skill && (
                      <div className="col-12">
                        <label className="form-label text-muted small mb-1">Skills</label>
                        <div className="fw-semibold">{worker.skill}</div>
                      </div>
                    )}
                    {"permanentAddress" in worker && worker.permanentAddress && (
                      <div className="col-12">
                        <label className="form-label text-muted small mb-1">Permanent Address</label>
                        <div className="fw-semibold">{worker.permanentAddress}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="col-xl-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-info text-white py-3">
                  <h5 className="card-title mb-0 fw-semibold">
                    <i className="bi bi-telephone me-2"></i>
                    Contact Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {"phone" in worker && worker.phone && (
                      <div className="col-sm-6">
                        <label className="form-label text-muted small mb-1">Phone Number</label>
                        <div className="fw-semibold">
                          <i className="bi bi-phone me-2 text-info"></i>
                          {worker.phone}
                        </div>
                      </div>
                    )}
                    {"email" in worker && worker.email && (
                      <div className="col-sm-6">
                        <label className="form-label text-muted small mb-1">Email Address</label>
                        <div className="fw-semibold">
                          <i className="bi bi-envelope me-2 text-info"></i>
                          {worker.email}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Identification */}
            <div className="col-xl-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header bg-success text-white py-3">
                  <h5 className="card-title mb-0 fw-semibold">
                    <i className="bi bi-fingerprint me-2"></i>
                    Identification
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {"aadhaarNumber" in worker && worker.aadhaarNumber && (
                      <div className="col-12">
                        <label className="form-label text-muted small mb-1">Aadhaar Number</label>
                        <div className="fw-semibold">
                          <i className="bi bi-person-badge me-2 text-success"></i>
                          {worker.aadhaarNumber}
                        </div>
                      </div>
                    )}
                    {"clearanceStatus" in worker && worker.clearanceStatus && (
                      <div className="col-12">
                        <label className="form-label text-muted small mb-1">Clearance Status</label>
                        <div>
                          <span className={`badge ${worker.clearanceStatus === "verified" ? "bg-success" : "bg-warning"} rounded-pill`}>
                            {worker.clearanceStatus === "verified" ? "Verified" : "Pending Verification"}
                          </span>
                        </div>
                      </div>
                    )}
                    {"image" in worker && worker.image && (
                      <div className="col-12">
                        <label className="form-label text-muted small mb-1 d-block">Profile Photo</label>
                        <img 
                          src={`http://localhost:8000/uploads/${worker.image}`} 
                          alt="Worker" 
                          className="rounded-3 border shadow-sm"
                          width="120"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Location Information */}
            {"location" in worker && worker.location && (worker.location.name || worker.location.latitude || worker.location.longitude) && (
              <div className="col-xl-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-header bg-warning text-dark py-3">
                    <h5 className="card-title mb-0 fw-semibold">
                      <i className="bi bi-geo-alt me-2"></i>
                      Location Information
                    </h5>
                  </div>
                  <div className="card-body">
                    <div className="row g-3">
                      {worker.location.name && (
                        <div className="col-12">
                          <label className="form-label text-muted small mb-1">Location Name</label>
                          <div className="fw-semibold">
                            <i className="bi bi-geo me-2 text-warning"></i>
                            {worker.location.name}
                          </div>
                        </div>
                      )}
                      {worker.location.latitude && (
                        <div className="col-sm-6">
                          <label className="form-label text-muted small mb-1">Latitude</label>
                          <div className="fw-semibold small">{worker.location.latitude}</div>
                        </div>
                      )}
                      {worker.location.longitude && (
                        <div className="col-sm-6">
                          <label className="form-label text-muted small mb-1">Longitude</label>
                          <div className="fw-semibold small">{worker.location.longitude}</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Additional Information */}
            <div className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-secondary text-white py-3">
                  <h5 className="card-title mb-0 fw-semibold">
                    <i className="bi bi-info-circle me-2"></i>
                    Additional Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-4">
                    <div className="col-md-4 text-center">
                      <div className="bg-primary bg-opacity-10 rounded-3 p-4">
                        <i className="bi bi-person-check display-6 text-primary mb-3"></i>
                        <h5 className="fw-bold">Profile Status</h5>
                        <p className="text-muted mb-0">
                          {worker.clearanceStatus === "verified" ? "Verified and Active" : "Under Review"}
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4 text-center">
                      <div className="bg-success bg-opacity-10 rounded-3 p-4">
                        <i className="bi bi-shield-check display-6 text-success mb-3"></i>
                        <h5 className="fw-bold">Aadhaar Verified</h5>
                        <p className="text-muted mb-0">
                          {worker.aadhaarNumber ? "Document Uploaded" : "Not Provided"}
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4 text-center">
                      <div className="bg-info bg-opacity-10 rounded-3 p-4">
                        <i className="bi bi-telephone-forward display-6 text-info mb-3"></i>
                        <h5 className="fw-bold">Contact Ready</h5>
                        <p className="text-muted mb-0">
                          {worker.phone ? "Available for Work" : "Update Phone Number"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}