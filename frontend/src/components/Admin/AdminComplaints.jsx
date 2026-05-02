import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal for viewing complaint
  const [showModal, setShowModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get("/booking/complaints");

      if (res.data.success) {
        setComplaints(res.data.data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="admin-complaints container">
      <h3 className="mb-4 fw-semibold">📢 All User Complaints</h3>

      {complaints.length === 0 ? (
        <p className="text-muted">No complaints available.</p>
      ) : (
        <div className="row">
          {complaints.map((c) => (
            <div className="col-md-6 mb-4" key={c._id}>
              <div className="card shadow-sm">
                <div className="card-body">

                  {/* User Details */}
                  <h5 className="fw-bold mb-1">
                    👤 {c.userId?.firstName} {c.userId?.lastName}
                  </h5>
                  <small className="text-muted">{c.userId?.email}</small>

                  {/* Worker Details */}
                  <p className="mt-2 mb-1">
                    <strong>Worker:</strong> {c.workerId?.name}
                  </p>

                  {/* Booking Date */}
                  <small className="text-muted">
                    📅 {new Date(c.bookingId?.date).toLocaleDateString("en-IN")}
                  </small>

                  {/* Complaint Text */}
                  <div className="mt-3">
                    <p className="fw-semibold">Complaint:</p>
                    <div className="bg-light p-3 rounded">{c.text}</div>
                  </div>

                  {/* Reply */}
                  <div className="mt-3">
                    <p className="fw-semibold">Worker Reply:</p>
                    {c.reply?.text ? (
                      <div className="p-3 bg-success text-white rounded">
                        {c.reply.text}
                        <div className="mt-1 small text-white-50">
                          Replied on{" "}
                          {new Date(c.reply.dateReplied).toLocaleString()}
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-warning text-dark rounded">
                        No reply yet
                      </div>
                    )}
                  </div>

                  {/* View More Button */}
                  <button
                    className="btn btn-outline-primary btn-sm mt-3"
                    onClick={() => {
                      setSelectedComplaint(c);
                      setShowModal(true);
                    }}
                  >
                    View Details
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && selectedComplaint && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Complaint Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body">
                <p><strong>User:</strong> {selectedComplaint.userId?.firstName} {selectedComplaint.userId?.lastName}</p>
                <p><strong>Worker:</strong> {selectedComplaint.workerId?.name}</p>

                <p className="fw-semibold">Complaint:</p>
                <div className="bg-light p-3 rounded">{selectedComplaint.text}</div>

                <p className="fw-semibold mt-3">Reply:</p>
                {selectedComplaint.reply?.text ? (
                  <div className="p-3 bg-success text-white rounded">
                    {selectedComplaint.reply.text}
                  </div>
                ) : (
                  <div className="p-3 bg-warning rounded">
                    No reply from worker
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
