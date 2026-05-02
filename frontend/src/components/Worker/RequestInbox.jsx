// import { useState, useEffect } from "react";
// import api from "../../api";

// export default function RequestInbox() {
//   const [requests, setRequests] = useState([]);
//   const workerID = localStorage.getItem("workerID");
//   // console.log(workerID, "workerID");

//   // Accept / Decline for now
//   // const handleAction = (id, action) => {
//   //   console.log(id,"id",action,"action");
    
//   // };

//   const handleAction = async (id, action) => {
//   try {
//     const newStatus = action === "accepted" ? "accepted" : "rejected";

//     // Log for debugging
//     console.log("Updating booking:", id, "→", newStatus);

//     const response = await api.put(`/workers/${id}/status/update`, { status: newStatus });

//     if (response.data.success) {
//       alert(`Request ${newStatus} successfully!`);
//       getRequest();

//       // Remove the updated request from list
//     } else {
//       alert("Failed to update booking.");
//     }

//   } catch (error) {
//     console.error("Error updating booking:", error);
//     alert("Server error while updating booking status");
//   }
// };


//   useEffect(() => {
//     getRequest();
//   }, []);

//   // const getRequest = async () => {
//   //   try {
//   //     const response = await api.get(`/workers/request/${workerID}`);
//   //     console.log("API Response:", response.data);

//   //     if (response.data.success) {
//   //       setRequests(response.data.data);
//   //     }
//   //   } catch (e) {
//   //     console.log(e);
//   //   }
//   // };

//   // Format Date
//   const getRequest = async () => {
//   try {
//     const response = await api.get(`/workers/request/${workerID}`);
//     console.log("API Response:", response.data);

//     if (response.data.success) {
//       // Filter only pending bookings
//       const pendingRequests = response.data.data.filter(req => req.status === "pending");
//       setRequests(pendingRequests);
//     }
//   } catch (e) {
//     console.log(e);
//   }
// };

  
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <div className="container py-4">
//       <h3 className="mb-4">📥 Request Inbox</h3>

//       {requests.length === 0 ? (
//         <div className="alert alert-info">No new hiring requests.</div>
//       ) : (
//         <div className="list-group">
//           {requests.map((req) => (
//             <div
//               key={req._id}
//               className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-wrap mb-2 shadow-sm"
//             >
//               <div className="me-3">
//                 <h5 className="mb-1">
//                   👤 {req.user?.firstName || "Unknown User"}
//                 </h5>

//                 <p className="mb-1 text-muted">
//                   🧹 Work: {req.workDescription}
//                 </p>

//                 <p className="mb-1 text-muted">
//                  ⌛ Duration: {req.duration}
//                 </p>

//                 <small className="text-secondary">
//                   📅 {formatDate(req.date)} | 🕒 {req.time}
//                 </small>
//                 <br />
//                 <small className="text-secondary">
//                   📍 {req.address}
//                 </small>
//                 <br />
//                 <strong>💰 Amount: ₹{req.totalAmount}</strong><br />
//                 <strong> Status: {req.status}</strong>
//               </div>

//               <div>
//                 <button
//                   className="btn btn-success btn-sm me-2"
//                   onClick={() => handleAction(req._id, "accepted")}
//                 >
//                   ✅ Accept
//                 </button>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => handleAction(req._id, "declined")}
//                 >
//                   ❌ Decline
//                 </button>
//               </div>

//               {/* <div>
//   <button
//     className={`btn btn-success btn-sm me-2 ${req.status === "cancelled" ? "disabled" : ""}`}
//     disabled={req.status === "cancelled"}
//     onClick={() => handleAction(req._id, "accepted")}
//   >
//     ✅ Accept
//   </button>

//   <button
//     className={`btn btn-danger btn-sm ${req.status === "cancelled" ? "disabled" : ""}`}
//     disabled={req.status === "cancelled"}
//     onClick={() => handleAction(req._id, "rejected")}
//   >
//     ❌ Decline
//   </button>
// </div> */}

//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import api from "../../api";

export default function RequestInbox() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const workerID = localStorage.getItem("workerID");

  const handleAction = async (id, action) => {
    try {
      const newStatus = action === "accepted" ? "accepted" : "rejected";

      console.log("Updating booking:", id, "→", newStatus);

      const response = await api.put(`/workers/${id}/status/update`, { status: newStatus });

      if (response.data.success) {
        alert(`Request ${newStatus} successfully!`);
        getRequest();
      } else {
        alert("Failed to update booking.");
      }
    } catch (error) {
      console.error("Error updating booking:", error);
      alert("Server error while updating booking status");
    }
  };

  useEffect(() => {
    getRequest();
  }, []);

  const getRequest = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/workers/request/${workerID}`);
      console.log("API Response:", response.data);

      if (response.data.success) {
        // Filter only pending bookings
        const pendingRequests = response.data.data.filter(req => req.status === "pending");
        setRequests(pendingRequests);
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
              <li className="breadcrumb-item active text-primary" aria-current="page">Request Inbox</li>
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
                    <i className="bi bi-inbox me-2"></i>
                    Request Inbox
                  </h2>
                  <p className="text-muted mb-0">
                    Manage your incoming job requests and booking invitations
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    New Requests: {requests.length}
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
                      <h4 className="card-title mb-1">{requests.length}</h4>
                      <p className="card-text mb-0 opacity-75">Pending Requests</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-clock-history fs-4 text-primary"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-warning text-dark">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {requests.reduce((sum, req) => sum + (req.totalAmount || 0), 0).toLocaleString()}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Potential Earnings</p>
                    </div>
                    <div className="bg-dark bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-currency-rupee fs-4"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            {/* <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-info text-white">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {requests.reduce((sum, req) => sum + (parseInt(req.duration) || 0), 0)}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Total Hours</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-clock fs-4"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            {/* <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-success text-white">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {new Set(requests.map(req => req.user?._id)).size}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Unique Clients</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-people fs-4"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>

          {/* Requests List */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="card-title mb-0 fw-semibold">
                <i className="bi bi-list-check me-2"></i>
                New Job Requests
              </h5>
            </div>
            <div className="card-body p-0">
              {requests.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-inbox display-1 text-muted"></i>
                  <h4 className="text-muted mt-3">No New Requests</h4>
                  <p className="text-muted mb-4">
                    You don't have any pending job requests at the moment. New requests will appear here.
                  </p>
                  <a href="/WorkerHistory" className="btn btn-primary rounded-pill px-4">
                    <i className="bi bi-clock-history me-2"></i>
                    Check Work History
                  </a>
                </div>
              ) : (
                <div className="row g-3 p-3">
                  {requests.map((req) => (
                    <div key={req._id} className="col-12">
                      <div className="card border-0 shadow-sm hover-shadow transition-all">
                        <div className="card-body">
                          <div className="row align-items-center">
                            {/* Client & Job Info */}
                            <div className="col-lg-5 mb-3 mb-lg-0">
                              <div className="d-flex align-items-start">
                                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                                  <i className="bi bi-person-circle text-primary fs-4"></i>
                                </div>
                                <div className="flex-grow-1">
                                  <h6 className="fw-semibold mb-1">{req.user?.firstName || "Unknown User"}</h6>
                                  <p className="text-muted small mb-2">
                                    <i className="bi bi-briefcase me-1"></i>
                                    {req.workDescription}
                                  </p>
                                  <div className="d-flex flex-wrap gap-2">
                                    {/* <span className="badge bg-light text-dark border">
                                      <i className="bi bi-clock me-1"></i>
                                      {req.duration} hours
                                    </span> */}
                                    <span className="badge bg-light text-dark border">
                                      <i className="bi bi-calendar3 me-1"></i>
                                      {formatDate(req.date)}
                                    </span>
                                    <span className="badge bg-light text-dark border">
                                      <i className="bi bi-clock me-1"></i>
                                      {req.time}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Location & Amount */}
                            <div className="col-lg-4 mb-3 mb-lg-0">
                              <div className="d-flex align-items-start h-100">
                                <div className="bg-info bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-geo-alt text-info"></i>
                                </div>
                                <div className="flex-grow-1">
                                  <h6 className="fw-semibold mb-1">Location</h6>
                                  <p className="text-muted small mb-2">
                                    <i className="bi bi-geo me-1"></i>
                                    {req.address}
                                  </p>
                                  {/* <div className="d-flex align-items-center">
                                    <i className="bi bi-currency-rupee text-success me-1"></i>
                                    <strong className="text-success fs-5">₹{req.totalAmount}</strong>
                                  </div> */}
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="col-lg-3">
                              <div className="d-flex flex-column gap-2">
                                <button
                                  className="btn btn-success rounded-pill fw-semibold"
                                  onClick={() => handleAction(req._id, "accepted")}
                                >
                                  <i className="bi bi-check-circle me-2"></i>
                                  Accept Request
                                </button>
                                <button
                                  className="btn btn-outline-danger rounded-pill fw-semibold"
                                  onClick={() => handleAction(req._id, "declined")}
                                >
                                  <i className="bi bi-x-circle me-2"></i>
                                  Decline
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Mobile View - Stacked Layout */}
                          <div className="row d-lg-none mt-3">
                            <div className="col-12">
                              <div className="border-top pt-3">
                                <div className="row g-2 mb-3">
                                  <div className="col-6">
                                    <small className="text-muted d-block mb-1">
                                      <strong>Duration:</strong>
                                    </small>
                                    <span className="badge bg-light text-dark border">
                                      {req.duration} hours
                                    </span>
                                  </div>
                                  <div className="col-6">
                                    <small className="text-muted d-block mb-1">
                                      <strong>Date:</strong>
                                    </small>
                                    <span className="badge bg-light text-dark border">
                                      {formatDate(req.date)}
                                    </span>
                                  </div>
                                  <div className="col-12">
                                    <small className="text-muted d-block mb-1">
                                      <strong>Location:</strong>
                                    </small>
                                    <small>{req.address}</small>
                                  </div>
                                </div>
                                <div className="d-grid gap-2">
                                  <button
                                    className="btn btn-success btn-sm rounded-pill"
                                    onClick={() => handleAction(req._id, "accepted")}
                                  >
                                    <i className="bi bi-check-circle me-2"></i>
                                    Accept
                                  </button>
                                  <button
                                    className="btn btn-outline-danger btn-sm rounded-pill"
                                    onClick={() => handleAction(req._id, "declined")}
                                  >
                                    <i className="bi bi-x-circle me-2"></i>
                                    Decline
                                  </button>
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

          {/* Quick Actions Footer */}
          {requests.length > 0 && (
            <div className="card border-0 shadow-sm mt-4">
              <div className="card-body text-center">
                <h6 className="text-muted mb-3">Quick Actions</h6>
                <div className="d-flex flex-wrap justify-content-center gap-2">
                  <button 
                    className="btn btn-outline-primary btn-sm rounded-pill"
                    onClick={() => {
                      if (window.confirm("Accept all pending requests?")) {
                        requests.forEach(req => handleAction(req._id, "accepted"));
                      }
                    }}
                  >
                    <i className="bi bi-check-all me-1"></i>
                    Accept All
                  </button>
                  <button 
                    className="btn btn-outline-secondary btn-sm rounded-pill"
                    onClick={getRequest}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Refresh List
                  </button>
                  <a href="/WorkerHistory" className="btn btn-outline-info btn-sm rounded-pill">
                    <i className="bi bi-clock-history me-1"></i>
                    View History
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}