// import React, { useEffect, useState } from "react";
// import "./WorkerPayement.css";
// import api from "../../api";

// export default function WorkerPayment() {
//   const [payments, setPayments] = useState([]);
//   const workerID = localStorage.getItem("workerID");

//   useEffect(() => {
//     fetchPaymentHistory();
//   }, []);

//   const fetchPaymentHistory = async () => {
//     try {
//       const response = await api.get(`/workers/${workerID}/payments`);
//       if (response.data.success) {
//         setPayments(response.data.data);
//       }
//     } catch (error) {
//       console.log("Error fetching payments:", error);
//     }
//   };

//   // Format Date
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <div className="payment-history-container">
//       <h2>Payment History</h2>

//       <table className="payment-history-table">
//         <thead>
//           <tr>
//             <th>User</th>
//             <th>Date</th>
//             <th>Job Description</th>
//             <th>Location</th>
//             <th>Amount</th>
//           </tr>
//         </thead>

//         <tbody>
//           {payments.length === 0 ? (
//             <tr>
//               <td colSpan="5" style={{ textAlign: "center" }}>
//                 No payments completed yet.
//               </td>
//             </tr>
//           ) : (
//             payments.map((pmt, index) => (
//               <tr key={index}>
//                 <td>{pmt.user?.firstName || "Unknown"}</td>
//                 <td>{formatDate(pmt.date)}</td>
//                 <td>{pmt.workDescription}</td>
//                 <td>{pmt.address}</td>
//                 <td>₹{pmt.totalAmount}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import "./WorkerPayement.css";
import api from "../../api";

export default function WorkerPayment() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const workerID = localStorage.getItem("workerID");

  useEffect(() => {
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/workers/${workerID}/payments`);
      if (response.data.success) {
        setPayments(response.data.data);
      }
    } catch (error) {
      console.log("Error fetching payments:", error);
    } finally {
      setLoading(false);
    }
  };

  // Format Date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Calculate total earnings
  const totalEarnings = payments.reduce((sum, payment) => sum + (payment.totalAmount || 0), 0);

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
              <li className="breadcrumb-item active text-primary" aria-current="page">Payment History</li>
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
                    <i className="bi bi-currency-rupee me-2"></i>
                    Payment History
                  </h2>
                  <p className="text-muted mb-0">
                    Track all your completed payments and earnings
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <span className="badge bg-success fs-6 px-3 py-2">
                    Total Payments: {payments.length}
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
                      <h4 className="card-title mb-1">₹{totalEarnings.toLocaleString()}</h4>
                      <p className="card-text mb-0 opacity-75">Total Earnings</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-wallet2 fs-4 text-dark"></i>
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
                      <h4 className="card-title mb-1">{payments.length}</h4>
                      <p className="card-text mb-0 opacity-75">Completed Payments</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-check-circle fs-4  text-dark"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm bg-info text-white">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                      <h4 className="card-title mb-1">
                        {payments.length > 0 
                          ? `₹${Math.round(totalEarnings / payments.length).toLocaleString()}` 
                          : '0'}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Average per Job</p>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-graph-up fs-4  text-dark"></i>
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
                        {payments.length > 0 
                          ? formatDate(payments[0].date) 
                          : 'No payments'}
                      </h4>
                      <p className="card-text mb-0 opacity-75">Last Payment</p>
                    </div>
                    <div className="bg-dark bg-opacity-20 rounded-circle p-3">
                      <i className="bi bi-calendar-check fs-4  text-light"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payments Table */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="card-title mb-0 fw-semibold">
                <i className="bi bi-list-check me-2"></i>
                Payment Details
              </h5>
            </div>
            <div className="card-body p-0">
              {payments.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-credit-card display-1 text-muted"></i>
                  <h4 className="text-muted mt-3">No Payments Yet</h4>
                  <p className="text-muted mb-4">
                    You haven't received any payments yet. Completed jobs will appear here.
                  </p>
                  <a href="/WorkerHistory" className="btn btn-primary rounded-pill px-4">
                    <i className="bi bi-clock-history me-2"></i>
                    Check Work History
                  </a>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="ps-4 py-3 fw-semibold text-muted border-0">Job Details</th>
                        <th className="py-3 fw-semibold text-muted border-0">Client</th>
                        <th className="py-3 fw-semibold text-muted border-0">Date</th>
                        <th className="py-3 fw-semibold text-muted border-0">Location</th>
                        <th className="pe-4 py-3 fw-semibold text-muted border-0 text-end">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((payment, index) => (
                        <tr key={index} className="border-top">
                          <td className="ps-4 py-3">
                            <div className="d-flex align-items-start">
                              <div className="bg-primary bg-opacity-10 rounded p-2 me-3">
                                <i className="bi bi-briefcase-fill text-primary"></i>
                              </div>
                              <div>
                                <h6 className="mb-1 fw-semibold">{payment.workDescription || "General Work"}</h6>
                                <small className="text-muted">
                                  <i className="bi bi-clock me-1"></i>
                                  {payment.duration || "N/A"} hours
                                </small>
                              </div>
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="d-flex align-items-center">
                              <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                                <i className="bi bi-person-fill text-info"></i>
                              </div>
                              <div>
                                <span className="fw-semibold d-block">{payment.user?.firstName || "Unknown"}</span>
                                <small className="text-muted">{payment.user?.phone || ""}</small>
                              </div>
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="text-nowrap">
                              <i className="bi bi-calendar3 me-2 text-muted"></i>
                              {formatDate(payment.date)}
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="d-flex align-items-center">
                              <i className="bi bi-geo-alt text-muted me-2"></i>
                              <small>{payment.address || "Location not specified"}</small>
                            </div>
                          </td>
                          <td className="pe-4 py-3 text-end">
                            <div className="d-flex flex-column align-items-end">
                              <strong className="text-success fs-5">₹{payment.totalAmount}</strong>
                              {payment.duration && (
                                <small className="text-muted">
                                  ₹{Math.round(payment.totalAmount / payment.duration)}/hr
                                </small>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Summary Card for Mobile */}
          {payments.length > 0 && (
            <div className="card border-0 shadow-sm mt-4 d-md-none">
              <div className="card-body text-center">
                <div className="row">
                  <div className="col-6">
                    <h5 className="text-success mb-1">₹{totalEarnings.toLocaleString()}</h5>
                    <small className="text-muted">Total Earned</small>
                  </div>
                  <div className="col-6">
                    <h5 className="text-primary mb-1">{payments.length}</h5>
                    <small className="text-muted">Total Jobs</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}