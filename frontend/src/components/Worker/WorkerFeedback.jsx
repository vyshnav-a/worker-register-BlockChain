// import { useEffect, useState } from "react";
// import api from "../../api";

// export default function WorkerFeedback() {
//   const id = localStorage.getItem("workerID");

//   const [feedbackList, setfeedback] = useState([]);

//   // Format date → dd-mm-yyyy
//   const formatDate = (isoDate) => {
//     if (!isoDate) return "N/A";

//     const [year, month, day] = isoDate.split("T")[0].split("-");
//     return `${day}-${month}-${year}`;
//   };

//   const fetchWorkerFeedback = async () => {
//     if (!id) {
//       console.log("workerID missing – skipping API call");
//       return;
//     }

//     try {
//       const { data } = await api.get(`/workers/feedback/${id}`);
//       console.log(data);

//       if (data.success) {
//         setfeedback(data.data);
//       } else {
//         setfeedback([]);
//       }
//     } catch (err) {
//       console.error("Fetch worker feedback error:", err);
//       setfeedback([]);
//     }
//   };

//   useEffect(() => {
//     if (id) {
//       fetchWorkerFeedback();
//     }
//   }, [id]);

//   return (
//     <div className="container py-4">
//       <h3 className="mb-4">📝 Feedback Received</h3>

//       {feedbackList.length === 0 ? (
//         <p>No feedback yet.</p>
//       ) : (
//         feedbackList.map((fb) => (
//           <div key={fb._id} className="card p-2 mb-2">
//             <h5>For</h5>

//             {/* WORK DESCRIPTION */}
//             <p className="m-0 p-0">{fb.bookingId?.workDescription}</p>

//             {/* FIXED DATE (only DD-MM-YYYY) */}
//             <p className="m-0 p-0">{formatDate(fb.bookingId?.date)}</p>

//             {/* USER NAME */}
//             <strong>{fb.userId?.firstName}:</strong>

//             {/* FEEDBACK */}
//             <p className="m-0 p-0">{fb.text}</p>

//             {/* FEEDBACK DATE (ONLY DATE, NO TIME) */}
//             <small className="text-muted">
//               {formatDate(fb.createdAt)}
//             </small>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../../api";
import "./WorkerFeedback.css";

export default function WorkerFeedback() {
  const id = localStorage.getItem("workerID");
  const [feedbackList, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  // Format date → dd-mm-yyyy
  const formatDate = (isoDate) => {
    if (!isoDate) return "N/A";
    const [year, month, day] = isoDate.split("T")[0].split("-");
    return `${day}-${month}-${year}`;
  };

  // Generate star rating display
  const renderStars = (rating) => {
    return "⭐".repeat(rating) + "☆".repeat(5 - rating);
  };

  const fetchWorkerFeedback = async () => {
    if (!id) {
      console.log("workerID missing – skipping API call");
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get(`/workers/feedback/${id}`);
      console.log(data);

      if (data.success) {
        setFeedback(data.data);
      } else {
        setFeedback([]);
      }
    } catch (err) {
      console.error("Fetch worker feedback error:", err);
      setFeedback([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchWorkerFeedback();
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
              <li className="breadcrumb-item active text-primary" aria-current="page">Feedback</li>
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
                    <i className="bi bi-chat-left-text me-2"></i>
                    Feedback Received
                  </h2>
                  <p className="text-muted mb-0">
                    Client reviews and feedback for your services
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    Total Feedback: {feedbackList.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Stats */}
          {feedbackList.length > 0 && (
            <div className="row mb-4">
              <div className="col-xl-3 col-md-6 mb-3">
                <div className="card border-0 shadow-sm bg-primary text-white">
                  <div className="card-body">
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1">
                        <h4 className="card-title mb-1">{feedbackList.length}</h4>
                        <p className="card-text mb-0 opacity-75">Total Reviews</p>
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-circle p-3">
                        <i className="bi bi-chat-square-text fs-4 text-dark"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="col-xl-3 col-md-6 mb-3">
                <div className="card border-0 shadow-sm bg-success text-white">
                  <div className="card-body">
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1">
                        <h4 className="card-title mb-1">
                          {feedbackList.filter(fb => fb.rating >= 4).length}
                        </h4>
                        <p className="card-text mb-0 opacity-75">Positive Reviews</p>
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-circle p-3">
                        <i className="bi bi-emoji-smile fs-4"></i>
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
                          {feedbackList.length > 0 
                            ? (feedbackList.reduce((sum, fb) => sum + (fb.rating || 0), 0) / feedbackList.length).toFixed(1)
                            : '0.0'
                          }
                        </h4>
                        <p className="card-text mb-0 opacity-75">Average Rating</p>
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-circle p-3">
                        <i className="bi bi-star-half fs-4"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}

              <div className="col-xl-3 col-md-6 mb-3">
                <div className="card border-0 shadow-sm bg-warning text-dark">
                  <div className="card-body">
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1">
                        <h4 className="card-title mb-1">
                          {feedbackList.length > 0 
                            ? formatDate(feedbackList[0].createdAt) 
                            : 'No feedback'
                          }
                        </h4>
                        <p className="card-text mb-0 opacity-75">Latest Feedback</p>
                      </div>
                      <div className="bg-dark bg-opacity-20 rounded-circle p-3">
                        <i className="bi bi-calendar-check fs-4 text-light"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Feedback List */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="card-title mb-0 fw-semibold">
                <i className="bi bi-list-check me-2"></i>
                Client Feedback
              </h5>
            </div>
            <div className="card-body">
              {feedbackList.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-chat-square display-1 text-muted"></i>
                  <h4 className="text-muted mt-3">No Feedback Yet</h4>
                  <p className="text-muted mb-4">
                    You haven't received any feedback yet. Client reviews will appear here after completed jobs.
                  </p>
                  <a href="/WorkerHistory" className="btn btn-primary rounded-pill px-4">
                    <i className="bi bi-clock-history me-2"></i>
                    Check Work History
                  </a>
                </div>
              ) : (
                <div className="row g-4">
                  {feedbackList.map((fb) => (
                    <div key={fb._id} className="col-12">
                      <div className="card border-0 shadow-sm hover-shadow transition-all">
                        <div className="card-body">
                          <div className="row align-items-start">
                            {/* Client & Job Info */}
                            <div className="col-md-4 mb-3 mb-md-0">
                              <div className="d-flex align-items-start">
                                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                                  <i className="bi bi-person-circle text-primary fs-4"></i>
                                </div>
                                <div>
                                  <h6 className="fw-semibold mb-1">{fb.userId?.firstName || "Client"}</h6>
                                  <p className="text-muted small mb-2">
                                    <i className="bi bi-calendar3 me-1"></i>
                                    Feedback on {formatDate(fb.createdAt)}
                                  </p>
                                  {fb.rating && (
                                    <div className="text-warning small">
                                      {renderStars(fb.rating)}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Job Details */}
                            <div className="col-md-4 mb-3 mb-md-0">
                              <div className="d-flex align-items-start">
                                <div className="bg-info bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-briefcase text-info"></i>
                                </div>
                                <div>
                                  <h6 className="fw-semibold mb-1">Job Details</h6>
                                  <p className="text-muted small mb-1">
                                    {fb.bookingId?.workDescription || "General Work"}
                                  </p>
                                  <p className="text-muted small mb-0">
                                    <i className="bi bi-calendar-check me-1"></i>
                                    {formatDate(fb.bookingId?.date)}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Feedback Text */}
                            <div className="col-md-4">
                              <div className="d-flex align-items-start h-100">
                                <div className="bg-success bg-opacity-10 rounded p-2 me-3">
                                  <i className="bi bi-chat-quote text-success"></i>
                                </div>
                                <div className="flex-grow-1">
                                  <h6 className="fw-semibold mb-1">Feedback</h6>
                                  <p className="mb-0 text-dark" style={{ lineHeight: "1.4" }}>
                                    "{fb.text || "No feedback text provided"}"
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Mobile View - Stacked Layout */}
                          <div className="row d-md-none mt-3">
                            <div className="col-12">
                              <div className="border-top pt-3">
                                <small className="text-muted d-block mb-2">
                                  <strong>Job:</strong> {fb.bookingId?.workDescription || "General Work"}
                                </small>
                                <small className="text-muted d-block mb-2">
                                  <strong>Work Date:</strong> {formatDate(fb.bookingId?.date)}
                                </small>
                                {fb.rating && (
                                  <small className="text-muted d-block mb-2">
                                    <strong>Rating:</strong> {renderStars(fb.rating)}
                                  </small>
                                )}
                                <div className="bg-light rounded p-3 mt-2">
                                  <small className="text-muted d-block mb-1">
                                    <strong>Feedback:</strong>
                                  </small>
                                  <p className="mb-0 small">"{fb.text || "No feedback text provided"}"</p>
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
    </div>
  );
}