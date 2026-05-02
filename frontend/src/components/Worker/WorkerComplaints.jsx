// import React, { useState, useEffect } from "react";
// import api from "../../api";

// export default function WorkerComplaints() {
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(true);
// const worker = localStorage.getItem("workerID")
// // console.log(worker);

//   // modal for reply
//   const [showReplyModal, setShowReplyModal] = useState(false);
//   const [replyText, setReplyText] = useState("");
//   const [activeComplaint, setActiveComplaint] = useState(null);

//   const fetchComplaints = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get(`/workers/complaints/${worker}`);
//       console.log(res);
      

//       if (res.data.success) {
//         setComplaints(res.data.data);
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchComplaints();
//   }, []);

//   const handleReplySubmit = async () => {
//     try {
//       const res = await api.put(
//         `/workers/complaints/reply/${activeComplaint._id}`,
//         { reply: replyText }
//       );

//       if (res.data.success) {
//         // Update UI locally
//         setComplaints((prev) =>
//           prev.map((c) =>
//             c._id === activeComplaint._id ? { ...c, reply: replyText } : c
//           )
//         );

//         setShowReplyModal(false);
//         fetchComplaints();
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <div className="spinner-border text-primary"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="row">
//       <h4 className="mb-3">Complaints Received</h4>

//       {complaints.length === 0 && (
//         <p className="text-muted">No complaints received.</p>
//       )}

//       {complaints.map((c) => (
//         <div key={c._id} className="col-lg-6 mb-4">
//           <div className="card shadow-sm">
//             <div className="card-body">

//               {/* User Info */}
//               <h6>FROM : </h6>
//               <h5 className="mb-0">
//                 {c.userId?.firstName} {c.userId?.lastName}
//               </h5>
//               <small className="text-muted">{c.userId?.email}</small>

//               <h6>For :</h6>
//                <small className="text-muted">{c.bookingId?.workDescription}</small><br />
//                <small className="text-muted">Date : {new Date(c.bookingId?.date).toLocaleDateString("en-IN", {
//   day: "2-digit",
//   month: "short",
//   year: "numeric",
// })}</small>

//               <div className="mt-3">
//                 <p className="fw-semibold mb-1">Complaint:</p>
//                 <div className="bg-light p-3 rounded">{c.text?.text || c.text}</div>
//               </div>

//               <div className="mt-3">
//                 <p className="fw-semibold mb-1">Reply:</p>
//                 {c.reply && !c.reply.text == "" ? (
//                   <div className="p-3 bg-success text-white rounded">
//                     {c.reply.text}
//                   </div>
//                 ) : (
//                   <div className="p-3 bg-warning text-dark rounded">
//                     No reply yet
//                   </div>
//                 )}
//               </div>

//               {/* Reply button */}
//               {c.reply.text == "" && (
//                 <button
//                   className="btn btn-primary btn-sm mt-3"
//                   onClick={() => {
//                     setActiveComplaint(c);
//                     setReplyText("");
//                     setShowReplyModal(true);
//                   }}
//                 >
//                   Reply Now
//                 </button>
//               )}

//             </div>
//           </div>
//         </div>
//       ))}

//       {/* Reply Modal */}
//       {showReplyModal && activeComplaint && (
//         <div
//           className="modal fade show d-block"
//           style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
//         >
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content">

//               <div className="modal-header">
//                 <h5>Reply to Complaint</h5>
//                 <button className="btn-close" onClick={() => setShowReplyModal(false)} />
//               </div>

//               <div className="modal-body">
//                 <textarea
//                   className="form-control"
//                   rows="5"
//                   placeholder="Enter your reply..."
//                   value={replyText}
//                   onChange={(e) => setReplyText(e.target.value)}
//                 ></textarea>
//               </div>

//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowReplyModal(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="btn btn-success"
//                   onClick={handleReplySubmit}
//                 >
//                   Send Reply
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import api from "../../api";

export default function WorkerComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const worker = localStorage.getItem("workerID");
  
  // Modal state
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [activeComplaint, setActiveComplaint] = useState(null);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/workers/complaints/${worker}`);
      console.log(res);
      
      if (res.data.success) {
        setComplaints(res.data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleReplySubmit = async () => {
    if (!replyText.trim()) {
      alert("Please enter a reply before submitting.");
      return;
    }

    try {
      const res = await api.put(
        `/workers/complaints/reply/${activeComplaint._id}`,
        { reply: replyText }
      );

      if (res.data.success) {
        setComplaints((prev) =>
          prev.map((c) =>
            c._id === activeComplaint._id ? { ...c, reply: { text: replyText } } : c
          )
        );
        setShowReplyModal(false);
        setReplyText("");
        alert("Reply submitted successfully!");
      }
    } catch (err) {
      console.log(err);
      alert("Failed to submit reply. Please try again.");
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
              <li className="breadcrumb-item active text-primary" aria-current="page">Complaints</li>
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
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    Complaints Received
                  </h2>
                  <p className="text-muted mb-0">
                    Manage and respond to client complaints and feedback
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    Total: {complaints.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="row mb-4">
            <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-primary text-white">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">{complaints.length}</h4>
                      <p className="card-text mb-0 opacity-75">Total Complaints</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-chat-dots fs-4 text-dark"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-warning text-dark">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {complaints.filter(c => !c.reply || !c.reply.text).length}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Pending Replies</p>
                    </div>
                    <div className="bg-dark bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-clock-history fs-4 text-light"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-success text-white">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {complaints.filter(c => c.reply && c.reply.text).length}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Replied</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-check-circle fs-4 text-dark"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-info text-white">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {new Set(complaints.map(c => c.userId?._id)).size}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Unique Clients</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-people fs-4 text-dark"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>

          {/* Complaints List */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="card-title mb-0 fw-semibold">
                <i className="bi bi-list-check me-2"></i>
                Client Complaints
              </h5>
            </div>
            <div className="card-body p-0">
              {complaints.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-emoji-smile display-1 text-muted"></i>
                  <h4 className="text-muted mt-3">No Complaints Yet</h4>
                  <p className="text-muted mb-4">
                    You haven't received any complaints from clients. Keep up the good work!
                  </p>
                  <a href="/WorkerHistory" className="btn btn-primary rounded-pill px-4">
                    <i className="bi bi-clock-history me-2"></i>
                    Check Work History
                  </a>
                </div>
              ) : (
                <div className="row g-3 p-3">
                  {complaints.map((c) => (
                    <div key={c._id} className="col-12">
                      <div className="card border-0 shadow-sm hover-shadow transition-all">
                        <div className="card-body">
                          <div className="row align-items-start">
                            {/* Client Information */}
                            <div className="col-lg-4 mb-3 mb-lg-0">
                              <div className="d-flex align-items-start">
                                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                                  <i className="bi bi-person-circle text-primary fs-4"></i>
                                </div>
                                <div>
                                  <h6 className="fw-semibold mb-1">
                                    {c.userId?.firstName} {c.userId?.lastName}
                                  </h6>
                                  <p className="text-muted small mb-2">
                                    <i className="bi bi-envelope me-1"></i>
                                    {c.userId?.email}
                                  </p>
                                  <div className="bg-light rounded-3 p-2">
                                    <small className="text-muted d-block">
                                      <i className="bi bi-briefcase me-1"></i>
                                      {c.bookingId?.workDescription || "General Work"}
                                    </small>
                                    <small className="text-muted">
                                      <i className="bi bi-calendar3 me-1"></i>
                                      {new Date(c.bookingId?.date).toLocaleDateString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                      })}
                                    </small>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Complaint Details */}
                            <div className="col-lg-4 mb-3 mb-lg-0">
                              <div className="d-flex align-items-start h-100">
                                <div className="bg-warning bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-exclamation-triangle text-warning"></i>
                                </div>
                                <div className="flex-grow-1">
                                  <h6 className="fw-semibold mb-2">Complaint Details</h6>
                                  <div className="bg-light p-3 rounded-3">
                                    <p className="mb-0 small">
                                      {c.text?.text || c.text || "No complaint text provided"}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Reply Status & Actions */}
                            <div className="col-lg-4">
                              <div className="d-flex flex-column h-100">
                                <h6 className="fw-semibold mb-2">Response Status</h6>
                                {c.reply && c.reply.text ? (
                                  <div className="bg-success text-white p-3 rounded-3 mb-3 flex-grow-1">
                                    <div className="d-flex align-items-start">
                                      <i className="bi bi-check-circle-fill me-2 mt-1"></i>
                                      <div>
                                        <strong>Replied</strong>
                                        <p className="mb-0 small">{c.reply.text}</p>
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="bg-warning text-dark p-3 rounded-3 mb-3 flex-grow-1">
                                    <div className="d-flex align-items-center">
                                      <i className="bi bi-clock-history me-2"></i>
                                      <strong>Pending Reply</strong>
                                    </div>
                                  </div>
                                )}
                                
                                {(!c.reply || !c.reply.text) && (
                                  <button
                                    className="btn btn-primary rounded-pill fw-semibold"
                                    onClick={() => {
                                      setActiveComplaint(c);
                                      setReplyText("");
                                      setShowReplyModal(true);
                                    }}
                                  >
                                    <i className="bi bi-reply me-2"></i>
                                    Reply Now
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Mobile View */}
                          <div className="row d-lg-none mt-3">
                            <div className="col-12">
                              <div className="border-top pt-3">
                                <div className="row g-2">
                                  <div className="col-12">
                                    <small className="text-muted d-block mb-1">
                                      <strong>Job:</strong> {c.bookingId?.workDescription}
                                    </small>
                                    <small className="text-muted d-block mb-2">
                                      <strong>Date:</strong> {new Date(c.bookingId?.date).toLocaleDateString("en-IN")}
                                    </small>
                                  </div>
                                  <div className="col-12">
                                    <small className="text-muted d-block mb-1">
                                      <strong>Complaint:</strong>
                                    </small>
                                    <div className="bg-light p-2 rounded mb-2">
                                      <small>{c.text?.text || c.text}</small>
                                    </div>
                                  </div>
                                  <div className="col-12">
                                    {(!c.reply || !c.reply.text) ? (
                                      <button
                                        className="btn btn-primary btn-sm w-100"
                                        onClick={() => {
                                          setActiveComplaint(c);
                                          setReplyText("");
                                          setShowReplyModal(true);
                                        }}
                                      >
                                        <i className="bi bi-reply me-2"></i>
                                        Reply
                                      </button>
                                    ) : (
                                      <div className="bg-success text-white p-2 rounded">
                                        <small>
                                          <strong>Replied:</strong> {c.reply.text}
                                        </small>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reply Modal */}
      {showReplyModal && activeComplaint && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-semibold">
                  <i className="bi bi-reply me-2"></i>
                  Reply to Complaint
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowReplyModal(false)}
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="mb-4">
                  <h6 className="fw-semibold mb-2">Complaint Details</h6>
                  <div className="bg-light rounded-3 p-3">
                    <div className="row g-2">
                      <div className="col-6">
                        <small className="text-muted">Client</small>
                        <div className="fw-semibold">
                          {activeComplaint.userId?.firstName} {activeComplaint.userId?.lastName}
                        </div>
                      </div>
                      <div className="col-6">
                        <small className="text-muted">Job</small>
                        <div className="fw-semibold">{activeComplaint.bookingId?.workDescription}</div>
                      </div>
                      <div className="col-12">
                        <small className="text-muted">Complaint</small>
                        <div className="fw-semibold text-danger">
                          {activeComplaint.text?.text || activeComplaint.text}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    <i className="bi bi-pencil me-1"></i>
                    Your Reply
                  </label>
                  <textarea
                    className="form-control rounded-3"
                    rows="5"
                    placeholder="Type your response to the client's complaint..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    style={{ resize: "none" }}
                  ></textarea>
                  <small className="text-muted mt-1">
                    Your reply will be sent to the client and cannot be edited later.
                  </small>
                </div>
              </div>

              <div className="modal-footer border-top-0 bg-light">
                <button 
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={() => setShowReplyModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary rounded-pill px-4"
                  onClick={handleReplySubmit}
                  disabled={!replyText.trim()}
                >
                  <i className="bi bi-send me-1"></i>
                  Send Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}