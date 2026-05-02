// import React, { useState, useEffect } from "react";
// import api from "../../api";

// export default function UserComplaints({ user, onMessage }) {
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchComplaints = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get(`/user/complaints/${user._id}`);
//       console.log(res);
      

//       if (res.data.success) {
//         setComplaints(res.data.data);
//       } else {
//         onMessage("❌ Failed to load complaints");
//       }
//     } catch (err) {
//       console.log(err);
//       onMessage("❌ Error loading complaints");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchComplaints();
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <div className="spinner-border text-primary"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="row">
//       <h4 className="mb-3">Your Complaints</h4>

//       {complaints.length === 0 && (
//         <p className="text-muted">No complaints submitted yet.</p>
//       )}

//       {complaints.map((c) => (
//         <div className="col-lg-6 mb-4" key={c._id}>
//           <div className="card shadow-sm">
//             <div className="card-body">

//               {/* Worker Info */}
//               <h5 className="mb-0">{c.worker?.name}</h5>
//               <small className="text-muted">
//                 Booking Date: {new Date(c.bookingId?.date).toLocaleDateString("en-IN", {
//   day: "2-digit",
//   month: "short",
//   year: "numeric",
// })}
//               </small><br />
//               <small className="text-muted">
//                 Worker: {c.workerId.name}

//               </small>

//               {/* User Complaint */}
//               <div className="mt-3">
//                 <p className="mb-1"><strong>Your Complaint:</strong></p>
//                 <div className="p-3 bg-light rounded">{c.text}</div>
//               </div>

//               {/* Worker Reply */}
//               <div className="mt-3">
//                 <p className="mb-1"><strong>Worker Reply:</strong></p>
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

//               {/* Status */}
//               <div className="mt-3">
//                 <span
//                   className={`badge ${
//                     c.reply && !c.reply.text == "" ? "bg-success" : "bg-warning text-dark"
//                   }`}
//                 >
//                   {c.reply && !c.reply.text == "" ? "Replied" : "Pending"}
//                 </span>
//               </div>

//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import api from "../../api";
import "./UserComplaints.css";

export default function UserComplaints({ user, onMessage }) {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/user/complaints/${user._id}`);
      console.log(res);

      if (res.data.success) {
        setComplaints(res.data.data);
      } else {
        onMessage("❌ Failed to load complaints");
      }
    } catch (err) {
      console.log(err);
      onMessage("❌ Error loading complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="user-complaints-container">
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="user-complaints-container">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm bg-primary text-white">
            <div className="card-body py-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h2 className="mb-2 fw-bold">
                    <i className="bi bi-flag me-3"></i>
                    Your Complaints
                  </h2>
                  <p className="mb-0 opacity-90">
                    Track and manage all your submitted complaints
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <div className="complaints-count bg-white bg-opacity-20 rounded-pill px-3 py-2 d-inline-block">
                    <span className="fw-bold">{complaints.length}</span> Total Complaints
                  </div>
                </div>
              </div>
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
                  <i className="bi bi-flag fs-4"></i>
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
                    {complaints.filter(c => !c.reply || c.reply.text === "").length}
                  </h4>
                  <p className="card-text mb-0 opacity-75">Pending Replies</p>
                </div>
                <div className="bg-dark bg-opacity-20 rounded-circle p-3">
                  <i className="bi bi-clock-history fs-4"></i>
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
                    {complaints.filter(c => c.reply && c.reply.text !== "").length}
                  </h4>
                  <p className="card-text mb-0 opacity-75">Replied</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-circle p-3">
                  <i className="bi bi-check-circle fs-4"></i>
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
                    {new Set(complaints.map(c => c.workerId?._id)).size}
                  </h4>
                  <p className="card-text mb-0 opacity-75">Workers Involved</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-circle p-3">
                  <i className="bi bi-people fs-4"></i>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>

      {/* Complaints List */}
      <div className="row">
        {complaints.length === 0 ? (
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <i className="bi bi-emoji-smile display-1 text-muted mb-3"></i>
                <h4 className="text-muted mb-3">No Complaints Yet</h4>
                <p className="text-muted mb-4">
                  You haven't submitted any complaints. Your complaint history will appear here.
                </p>
                <a href="/BookingHistory" className="btn btn-primary rounded-pill px-4">
                  <i className="bi bi-clock-history me-2"></i>
                  Check Booking History
                </a>
              </div>
            </div>
          </div>
        ) : (
          complaints.map((complaint) => (
            <div className="col-xl-6 col-lg-12 mb-4" key={complaint._id}>
              <div className="complaint-card card border-0 shadow-sm h-100 hover-lift">
                <div className="card-body p-4">
                  {/* Header Section */}
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div className="d-flex align-items-center">
                      <div className="worker-avatar me-3">
                        <img
                          src={complaint.workerId?.image ? `http://localhost:8000/uploads/${complaint.workerId.image}` : "/default-avatar.png"}
                          alt={complaint.workerId?.name}
                          className="avatar-img"
                        />
                        <div className={`status-indicator ${complaint.reply && complaint.reply.text !== "" ? 'replied' : 'pending'}`}></div>
                      </div>
                      <div>
                        <h5 className="worker-name mb-1 fw-bold">{complaint.workerId?.name}</h5>
                        <p className="worker-role text-muted mb-0 small">{complaint.workerId?.jobTitle}</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className={`status-badge ${complaint.reply && complaint.reply.text !== "" ? 'bg-success' : 'bg-warning'}`}>
                        <i className={`bi ${complaint.reply && complaint.reply.text !== "" ? 'bi-check-circle' : 'bi-clock'} me-1`}></i>
                        {complaint.reply && complaint.reply.text !== "" ? "Replied" : "Pending"}
                      </span>
                      <div className="complaint-date mt-1">
                        <small className="text-muted">
                          <i className="bi bi-calendar3 me-1"></i>
                          {formatDate(complaint.bookingId?.date)}
                        </small>
                      </div>
                    </div>
                  </div>

                  {/* Work Details */}
                  {complaint.bookingId?.workDescription && (
                    <div className="work-details mb-3">
                      <h6 className="fw-semibold text-muted mb-2">
                        <i className="bi bi-briefcase me-2"></i>
                        Work Details
                      </h6>
                      <div className="bg-light rounded-3 p-3">
                        <p className="mb-0 small">{complaint.bookingId.workDescription}</p>
                      </div>
                    </div>
                  )}

                  {/* Complaint Text */}
                  <div className="complaint-content mb-4">
                    <h6 className="fw-semibold text-muted mb-2">
                      <i className="bi bi-chat-left-text me-2"></i>
                      Your Complaint
                    </h6>
                    <div className="complaint-text bg-light rounded-3 p-3">
                      <p className="mb-0">{complaint.text}</p>
                    </div>
                    <small className="text-muted mt-1">
                      <i className="bi bi-clock me-1"></i>
                      Submitted on {formatDate(complaint.createdAt)}
                    </small>
                  </div>

                  {/* Worker Reply */}
                  <div className="worker-reply">
                    <h6 className="fw-semibold text-muted mb-2">
                      <i className="bi bi-reply me-2"></i>
                      Worker's Response
                    </h6>
                    {complaint.reply && complaint.reply.text !== "" ? (
                      <div className="reply-content bg-success text-white rounded-3 p-3">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-person-check-fill me-2 mt-1"></i>
                          <div>
                            <p className="mb-0">{complaint.reply.text}</p>
                            <small className="opacity-75 mt-2 d-block">
                              <i className="bi bi-clock me-1"></i>
                              Replied on {formatDate(complaint.reply.createdAt || complaint.updatedAt)}
                            </small>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="reply-pending bg-warning text-dark rounded-3 p-3">
                        <div className="d-flex align-items-center">
                          <i className="bi bi-clock-history me-2"></i>
                          <div>
                            <p className="mb-0">Waiting for worker's response</p>
                            <small className="opacity-75">
                              The worker hasn't replied to your complaint yet.
                            </small>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Actions */}
      {complaints.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center">
                {/* <h6 className="text-muted mb-3">Need Help?</h6> */}
                <div className="d-flex flex-wrap justify-content-center gap-2">
                  {/* <button className="btn btn-outline-primary btn-sm rounded-pill">
                    <i className="bi bi-question-circle me-1"></i>
                    Help Center
                  </button> */}
                  <button className="btn btn-outline-secondary btn-sm rounded-pill" onClick={fetchComplaints}>
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Refresh
                  </button>
                  {/* <a href="/BookingHistory" className="btn btn-outline-info btn-sm rounded-pill">
                    <i className="bi bi-clock-history me-1"></i>
                    Booking History
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}