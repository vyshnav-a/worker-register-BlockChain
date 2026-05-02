


import React, { useEffect, useState } from "react";
import "./WorkerHistory.css";
import api from "../../api";

export default function WorkerHistory() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all"); 
  const workerID = localStorage.getItem("workerID");
  const [showAmountModal, setShowAmountModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [newAmount, setNewAmount] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRequest();
  }, []);

  const getRequest = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/workers/request/${workerID}`);
      console.log("API Response:", response.data);

      if (response.data.success) {
        setRequests(response.data.data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: "bg-warning", text: "Pending" },
      accepted: { class: "bg-info", text: "Accepted" },
      rejected: { class: "bg-danger", text: "Rejected" },
      completed: { class: "bg-success", text: "Completed" }
    };
    
    const config = statusConfig[status] || { class: "bg-secondary", text: status };
    return <span className={`badge ${config.class} rounded-pill`}>{config.text}</span>;
  };

  const filteredRequests = requests.filter((req) =>
    filter === "all" ? true : req.status === filter
  );

  const openAmountModal = (job) => {
    console.log(job);
    
    setSelectedJob(job);
    setNewAmount(job.totalAmount || "");
    setShowAmountModal(true);
  };

  const updateAmount = async () => {
    console.log('hhhhhhhhhhhhiiiiiiiiiitt');
    
    try {
      const response = await api.put(`/booking/${selectedJob._id}/amount`, {
        duration: selectedJob.duration,
        totalAmount: selectedJob.totalAmount,
      });

      if (response.data.success) {
        alert("Amount updated successfully!");
        setRequests((prev) =>
          prev.map((item) =>
            item._id === selectedJob._id
              ? {
                  ...item,
                  duration: selectedJob.duration,
                  totalAmount: selectedJob.totalAmount,
                }
              : item
          )
        );
        setShowAmountModal(false);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to update amount.");
    }
  };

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
              <li className="breadcrumb-item active text-primary" aria-current="page">Work History</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          {/* Header Card */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h2 className="card-title mb-1 fw-bold text-primary">
                    <i className="bi bi-clock-history me-2"></i>
                    Work History
                  </h2>
                  <p className="text-muted mb-0">
                    Track and manage all your job requests in one place
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    Total Jobs: {filteredRequests.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h6 className="card-subtitle mb-3 text-muted fw-semibold">Filter by Status:</h6>
              <div className="d-flex flex-wrap gap-2">
                {[
                  { key: "all", label: "All Jobs", variant: "primary" },
                  { key: "pending", label: "Pending", variant: "warning" },
                  { key: "accepted", label: "Accepted", variant: "info" },
                  { key: "rejected", label: "Rejected", variant: "danger" },
                  { key: "completed", label: "Completed", variant: "success" }
                ].map(({ key, label, variant }) => (
                  <button
                    key={key}
                    className={`btn ${filter === key ? `btn-${variant}` : `btn-outline-${variant}`} rounded-pill px-4`}
                    onClick={() => setFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Jobs List */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              {filteredRequests.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-inbox display-1 text-muted"></i>
                  <h4 className="text-muted mt-3">No jobs found</h4>
                  <p className="text-muted">
                    {filter === "all" 
                      ? "You haven't received any job requests yet." 
                      : `No ${filter} jobs found.`}
                  </p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="ps-4 py-3 fw-semibold text-muted border-0">Job Details</th>
                        <th className="py-3 fw-semibold text-muted border-0">Contractor</th>
                        <th className="py-3 fw-semibold text-muted border-0">Date</th>
                        <th className="py-3 fw-semibold text-muted border-0">Duration</th>
                        <th className="py-3 fw-semibold text-muted border-0">Status</th>
                        <th className="pe-4 py-3 fw-semibold text-muted border-0 text-end">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRequests.slice().reverse().map((work, index) => (
                        <tr key={index} className="border-top">
                          <td className="ps-4 py-3">
                            <div className="d-flex align-items-start">
                              <div className="bg-primary bg-opacity-10 rounded p-2 me-3">
                                <i className="bi bi-briefcase-fill text-primary"></i>
                              </div>
                              <div>
                                <h6 className="mb-1 fw-semibold">{work.workDescription || "General Work"}</h6>
                                <small className="text-muted">
                                  <i className="bi bi-geo-alt me-1"></i>
                                  {work.address || "Location not specified"}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="d-flex align-items-center">
                              <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                                <i className="bi bi-person-fill text-info"></i>
                              </div>
                              <span className="fw-semibold">{work.user?.firstName || "Unknown"}</span>
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="text-nowrap">
                              <i className="bi bi-calendar3 me-2 text-muted"></i>
                              {formatDate(work.date)}
                            </div>
                          </td>
                          <td className="py-3">
                            <span className="badge bg-light text-dark border px-3 py-2">
                              <i className="bi bi-clock me-1"></i>
                              {work.duration} hrs
                            </span>
                          </td>
                          <td className="py-3">
                            {getStatusBadge(work.status)}
                          </td>
                          <td className="pe-4 py-3 text-end">
                            {work.totalAmount > 0 ? (
                              <div>
                                <strong className="text-success fs-5">₹{work.totalAmount}</strong>
                                <div>
                                  <small className="text-muted">
                                    {work.duration} hrs × ₹{work.worker?.hourlyRate || 0}/hr
                                  </small>
                                </div>
                              </div>
                            ) : (
                              <button
                                className="btn btn-primary btn-sm rounded-pill px-3"
                                onClick={() => openAmountModal(work)}
                                disabled={work.status !== "accepted"}
                              >
                                <i className="bi bi-plus-circle me-1"></i>
                                Add Amount
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Update Amount Modal */}
      {showAmountModal && selectedJob && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-semibold">
                  <i className="bi bi-currency-rupee me-2"></i>
                  Update Work Details
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowAmountModal(false)}
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="mb-4">
                  <h6 className="fw-semibold mb-2">Job Information</h6>
                  <div className="bg-light rounded-3 p-3">
                    <div className="row g-2">
                      <div className="col-6">
                        <small className="text-muted">Work Description</small>
                        <div className="fw-semibold">{selectedJob.workDescription}</div>
                      </div>
                      <div className="col-6">
                        <small className="text-muted">Contractor</small>
                        <div className="fw-semibold">{selectedJob.user?.firstName}</div>
                      </div>
                      <div className="col-6">
                        <small className="text-muted">Hourly Rate</small>
                        <div className="fw-semibold text-success">
                          ₹{selectedJob.worker?.hourlyRate || 0}/hr
                        </div>
                      </div>
                      <div className="col-6">
                        <small className="text-muted">Location</small>
                        <div className="fw-semibold">{selectedJob.address}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-clock me-1"></i>
                      Work Duration (Hours)
                    </label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      value={selectedJob.duration || ""}
                      onChange={(e) => {
                        const hours = Number(e.target.value);
                        const rate = selectedJob.worker?.hourlyRate || 0;
                        setSelectedJob({
                          ...selectedJob,
                          duration: hours,
                          totalAmount: hours * rate
                        });
                      }}
                      min="1"
                      placeholder="Enter work duration"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-currency-rupee me-1"></i>
                      Total Amount
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-success text-white border-0">₹</span>
                      <input
                        type="number"
                        className="form-control rounded-3 border-0 bg-success bg-opacity-10"
                        value={selectedJob.totalAmount || 0}
                        disabled
                        style={{ fontWeight: "600" }}
                      />
                    </div>
                    <small className="text-muted mt-1">
                      Calculated automatically: {selectedJob.duration || 0} hours × ₹{selectedJob.worker?.hourlyRate || 0}/hour
                    </small>
                  </div>
                </div>
              </div>

              <div className="modal-footer border-top-0 bg-light">
                <button 
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={() => setShowAmountModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary rounded-pill px-4"
                  onClick={updateAmount}
                  disabled={!selectedJob.duration || selectedJob.duration < 1}
                >
                  <i className="bi bi-check-circle me-1"></i>
                  Update Amount
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}