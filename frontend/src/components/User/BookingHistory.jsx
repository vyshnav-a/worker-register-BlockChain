


// import React, { useState, useEffect } from "react";
// import api from "../../api";
// import "./BookingHistory.css";

// function BookingHistory({ user, onMessage = (m) => alert(m), onTabChange }) {
//   const [bookings, setBookings] = useState([]);
//   const [filteredBookings, setFilteredBookings] = useState([]);
//   const [filterStatus, setFilterStatus] = useState("");
//   const [loading, setLoading] = useState(true);

//   // modals & selected booking
//   const [showCancelModal, setShowCancelModal] = useState(false);
//   const [bookingToCancel, setBookingToCancel] = useState(null);

//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);

//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [bookingToPay, setBookingToPay] = useState(null);

//   // feedback / complaint / rating modal states
//   const [showFeedbackModal, setShowFeedbackModal] = useState(false);
//   const [showComplaintModal, setShowComplaintModal] = useState(false);
//   const [showRatingModal, setShowRatingModal] = useState(false);

//   const [activeBooking, setActiveBooking] = useState(null);
//   const [feedbackText, setFeedbackText] = useState("");
//   const [complaintText, setComplaintText] = useState("");
//   const [ratingValue, setRatingValue] = useState(5);

//   // Helper to refresh bookings from server
//   const fetchBookings = async () => {
//     try {
//       setLoading(true);
//       if (!user || !user._id) {
//         onMessage("❌ User not logged in.");
//         setLoading(false);
//         return;
//       }
//       const res = await api.get(`/booking/user/${user._id}`);
//       if (res.data?.success) {
//         setBookings(res.data.data);
//         console.log(res);

//       } else {
//         onMessage("❌ Failed to fetch bookings.");
//       }
//     } catch (err) {
//       console.error(err);
//       onMessage("❌ Error fetching bookings.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   // apply frontend filter whenever bookings or filterStatus changes
//   useEffect(() => {
//     if (filterStatus) {
//       setFilteredBookings(bookings.filter((b) => b.status === filterStatus));
//     } else {
//       setFilteredBookings(bookings);
//     }
//   }, [bookings, filterStatus]);

//   // small utilities
//   const formatDate = (d) =>
//     new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

//   const getStatusBadge = (status) => {
//     const statusConfig = {
//       completed: { class: "bg-success", icon: "bi-check-circle" },
//       accepted: { class: "bg-primary", icon: "bi-clock" },
//       pending: { class: "bg-warning", icon: "bi-hourglass" },
//       cancelled: { class: "bg-danger", icon: "bi-x-circle" },
//       rejected: { class: "bg-secondary", icon: "bi-slash-circle" }
//     };
//     const config = statusConfig[status] || { class: "bg-secondary", icon: "bi-question-circle" };
//     return { class: config.class, icon: config.icon };
//   };

//   // Cancel
//   const handleCancelClick = (id) => {
//     const b = bookings.find((x) => x._id === id);
//     setBookingToCancel(b);
//     setShowCancelModal(true);
//   };

//   const handleConfirmCancel = async () => {
//     if (!bookingToCancel) return;
//     try {
//       const res = await api.put(`/booking/${bookingToCancel._id}/status`, { status: "cancelled" });
//       if (res.data.success) {
//         setBookings((prev) => prev.map((b) => (b._id === bookingToCancel._id ? { ...b, status: "cancelled" } : b)));
//         onMessage("❌ Booking cancelled");
//       }
//     } catch (err) {
//       console.error(err);
//       onMessage("❌ Cancel failed");
//     } finally {
//       setShowCancelModal(false);
//       setBookingToCancel(null);
//     }
//   };

//   // Payment
//   const handlePayNow = (booking) => {
//     setBookingToPay(booking);
//     setShowPaymentModal(true);
//   };

//   const doPayment = async () => {
//     if (!bookingToPay) return;
//     try {
//       const res = await api.put(`/booking/${bookingToPay._id}/payment`);
//       if (res.data.success) {
//         setBookings((prev) => prev.map((b) => (b._id === bookingToPay._id ? { ...b, paymentStatus: "completed" } : b)));
//         onMessage("💰 Payment completed");
//       }
//     } catch (err) {
//       console.error(err);
//       onMessage("❌ Payment failed");
//     } finally {
//       setShowPaymentModal(false);
//       setBookingToPay(null);
//     }
//   };

//   // Work Completed
//   const handleWorkCompleted = async (booking) => {
//     try {
//       const res = await api.put(`/booking/${booking._id}/status`, { status: "completed" });
//       if (res.data.success) {
//         setBookings((prev) => prev.map((b) => (b._id === booking._id ? { ...b, status: "completed" } : b)));
//         onMessage("✅ Marked completed");
//       }
//     } catch (err) {
//       console.error(err);
//       onMessage("❌ Update failed");
//     }
//   };

//   // Feedback, Complaint, Rating flows
//   const handleFeedbackOpen = (booking) => {
//     setActiveBooking(booking);
//     setFeedbackText("");
//     setShowFeedbackModal(true);
//   };

//   const submitFeedback = async () => {
//     if (!activeBooking) return;
//     if (!feedbackText.trim()) return onMessage("Please enter feedback");

//     try {
//       const payload = {
//         userId: user._id,
//         workerId: activeBooking.worker._id,
//         bookingId: activeBooking._id,
//         text: feedbackText.trim(),
//       };
//       const res = await api.post(`/booking/${activeBooking._id}/feedback`, payload);

//       if (res.data.success) {
//         onMessage("✅ Feedback saved");
//         setBookings((prev) => prev.map((b) => (b._id === activeBooking._id ? { ...b, _hasFeedback: true } : b)));
//         setShowFeedbackModal(false);
//         setActiveBooking(null);
//       }
//     } catch (err) {
//       console.error(err);
//       const msg = err.response?.data?.message || "Failed to submit feedback";
//       onMessage(`❌ ${msg}`);
//     }
//   };

//   const handleComplaintOpen = (booking) => {
//     setActiveBooking(booking);
//     setComplaintText("");
//     setShowComplaintModal(true);
//   };

//   const submitComplaint = async () => {
//     if (!activeBooking) return;
//     if (!complaintText.trim()) return onMessage("Please enter complaint");

//     try {
//       const payload = {
//         userId: user._id,
//         workerId: activeBooking.worker._id,
//         bookingId: activeBooking._id,
//         text: complaintText.trim(),
//       };

//       const res = await api.post(`/booking/${activeBooking._id}/complaint`, payload);

//       if (res.data.success) {
//         onMessage("✅ Complaint submitted");
//         setShowComplaintModal(false);
//         setActiveBooking(null);
//       }
//     } catch (err) {
//       console.error(err);
//       onMessage("❌ Complaint failed");
//     }
//   };

//   const handleRatingOpen = (booking) => {
//     setActiveBooking(booking);
//     setRatingValue(5);
//     setShowRatingModal(true);
//   };

//   const submitRating = async () => {
//     if (!activeBooking) return;
//     try {
//       const payload = {
//         userId: user._id,
//         workerId: activeBooking.worker._id,
//         rating: Number(ratingValue),
//       };
//       const res = await api.post(`/booking/${activeBooking._id}/rating`, payload);

//       if (res.data.success) {
//         onMessage("⭐ Rating saved");
//         setBookings((prev) => prev.map((b) => (b._id === activeBooking._id ? { ...b, _hasRating: true } : b)));
//         if (res.data.updatedWorker) {
//           setBookings((prev) =>
//             prev.map((bk) =>
//               bk.worker && bk.worker._id === res.data.updatedWorker._id
//                 ? { ...bk, worker: { ...bk.worker, avgRating: res.data.updatedWorker.avgRating, ratingCount: res.data.updatedWorker.ratingCount } }
//                 : bk
//             )
//           );
//         }
//         setShowRatingModal(false);
//         setActiveBooking(null);
//       }
//     } catch (err) {
//       console.error(err);
//       const msg = err.response?.data?.message || "Failed to submit rating";
//       onMessage(`❌ ${msg}`);
//     }
//   };

//   const hasFeedback = (booking) => booking._hasFeedback || booking._feedbackExists || false;
//   const hasRating = (booking) => booking._hasRating || booking._ratingExists || false;

//   // counts for filter buttons
//   const statusCounts = {
//     All: bookings.length,
//     pending: bookings.filter((b) => b.status === "pending").length,
//     accepted: bookings.filter((b) => b.status === "accepted").length,
//     completed: bookings.filter((b) => b.status === "completed").length,
//     cancelled: bookings.filter((b) => b.status === "cancelled").length,
//     rejected: bookings.filter((b) => b.status === "rejected").length,
//   };

//   if (loading) {
//     return (
//       <div className="booking-history-container">
//         <div className="d-flex justify-content-center align-items-center py-5">
//           <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="booking-history-container">
//       {/* Header Section */}
//       <div className="row mb-4">
//         <div className="col-12">
//           <div className="card border-0 shadow-sm bg-primary text-white">
//             <div className="card-body py-4">
//               <div className="row align-items-center">
//                 <div className="col-md-8">
//                   <h2 className="mb-2 fw-bold">
//                     <i className="bi bi-clock-history me-3"></i>
//                     Booking History
//                   </h2>
//                   <p className="mb-0 opacity-90">
//                     Manage and track all your service bookings in one place
//                   </p>
//                 </div>
//                 <div className="col-md-4 text-md-end">
//                   <div className="bookings-count bg-black bg-opacity-20 rounded-pill px-3 py-2 d-inline-block">
//                     <span className="fw-bold">{bookings.length}</span> Total Bookings
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Filter Section */}
//       <div className="row mb-4">
//         <div className="col-12">
//           <div className="card border-0 shadow-sm">
//             <div className="card-body p-4">
//               <div className="row align-items-center">
//                 <div className="col-md-8">
//                   <h6 className="fw-semibold text-muted mb-3">Filter by Status:</h6>
//                   <div className="filter-buttons d-flex flex-wrap gap-2">
//                     <button
//                       className={`filter-btn ${!filterStatus ? 'active' : ''}`}
//                       onClick={() => setFilterStatus("")}
//                     >
//                       <span className="filter-text">All</span>
//                       <span className="filter-count">{statusCounts.All}</span>
//                     </button>

//                     <button
//                       className={`filter-btn ${filterStatus === "pending" ? 'active' : ''}`}
//                       onClick={() => setFilterStatus("pending")}
//                     >
//                       <span className="filter-text">Pending</span>
//                       <span className="filter-count">{statusCounts.pending}</span>
//                     </button>

//                     <button
//                       className={`filter-btn ${filterStatus === "accepted" ? 'active' : ''}`}
//                       onClick={() => setFilterStatus("accepted")}
//                     >
//                       <span className="filter-text">Accepted</span>
//                       <span className="filter-count">{statusCounts.accepted}</span>
//                     </button>

//                     <button
//                       className={`filter-btn ${filterStatus === "completed" ? 'active' : ''}`}
//                       onClick={() => setFilterStatus("completed")}
//                     >
//                       <span className="filter-text">Completed</span>
//                       <span className="filter-count">{statusCounts.completed}</span>
//                     </button>

//                     <button
//                       className={`filter-btn ${filterStatus === "cancelled" ? 'active' : ''}`}
//                       onClick={() => setFilterStatus("cancelled")}
//                     >
//                       <span className="filter-text">Cancelled</span>
//                       <span className="filter-count">{statusCounts.cancelled}</span>
//                     </button>
//                   </div>
//                 </div>
//                 <div className="col-md-4 text-md-end">
//                   <button
//                     className="btn btn-outline-primary rounded-pill px-4"
//                     onClick={fetchBookings}
//                   >
//                     <i className="bi bi-arrow-clockwise me-2"></i>
//                     Refresh
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bookings Grid */}
//       <div className="row">
//         {filteredBookings.length === 0 ? (
//           <div className="col-12">
//             <div className="card border-0 shadow-sm">
//               <div className="card-body text-center py-5">
//                 <i className="bi bi-calendar-x display-1 text-muted mb-3"></i>
//                 <h4 className="text-muted mb-3">No Bookings Found</h4>
//                 <p className="text-muted mb-4">
//                   {filterStatus ? `No ${filterStatus} bookings found.` : "You haven't made any bookings yet."}
//                 </p>
//                 {filterStatus && (
//                   <button
//                     className="btn btn-primary rounded-pill px-4"
//                     onClick={() => setFilterStatus("")}
//                   >
//                     View All Bookings
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         ) : (
//           filteredBookings.map((booking) => {
//             const statusConfig = getStatusBadge(booking.status);
//             return (
//               <div key={booking._id} className="col-xl-6 col-lg-12 mb-4">
//                 <div className="booking-card card border-0 shadow-sm h-100 hover-lift">
//                   <div className="card-body p-4">
//                     {/* Header Section */}
//                     <div className="d-flex justify-content-between align-items-start mb-3">
//                       <div className="d-flex align-items-center">
//                         <div className="worker-avatar me-3">
//                           <img
//                             src={booking.worker?.image ? `http://localhost:8000/uploads/${booking.worker.image}` : "/default-avatar.png"}
//                             alt={booking.worker?.name}
//                             className="avatar-img"
//                           />
//                         </div>
//                         <div>
//                           <h5 className="worker-name mb-1 fw-bold">{booking.worker?.name}</h5>
//                           <p className="worker-role text-muted mb-0 small">{booking.worker?.jobTitle}</p>
//                         </div>
//                       </div>
//                       <div className="text-end">
//                         <span className={`status-badge ${statusConfig.class}`}>
//                           <i className={`${statusConfig.icon} me-1`}></i>
//                           {booking.status}
//                         </span>
//                         <div className="booking-date mt-1">
//                           <small className="text-muted">
//                             <i className="bi bi-calendar3 me-1"></i>
//                             {formatDate(booking.date)}
//                           </small>
//                         </div>
//                         <div className="booking-time">
//                           <small className="text-muted">
//                             <i className="bi bi-clock me-1"></i>
//                             {booking.time}
//                           </small>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Work Description */}
//                     <div className="work-description mb-3">
//                       <p className="mb-2 text-dark">{booking.workDescription}</p>
//                     </div>

//                     {/* Pricing & Duration */}
//                     <div className="booking-details row g-2 mb-3">
//                       <div className="col-6">
//                         <div className="detail-item">
//                           <small className="text-muted">Hourly Rate</small>
//                           <div className="fw-semibold">₹{booking.worker?.hourlyRate || 0}/hr</div>
//                         </div>
//                       </div>
//                       {booking.status === "accepted" && booking.totalAmount > 0 && (
//                         <div className="col-6">
//                           <div className="detail-item text-end">
//                             <small className="text-muted">Total Amount</small>
//                             <div className="fw-bold text-success fs-5">₹{booking.totalAmount}</div>
//                           </div>
//                         </div>
//                       )}
//                       {booking.duration && (
//                         <div className="col-6">
//                           <div className="detail-item">
//                             <small className="text-muted">Duration</small>
//                             <div className="fw-semibold">{booking.duration} hours</div>
//                           </div>
//                         </div>
//                       )}
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="action-buttons d-flex flex-wrap gap-2">
//                       {booking.status === "pending" && (
//                         <button
//                           className="btn btn-outline-danger btn-sm rounded-pill"
//                           onClick={() => handleCancelClick(booking._id)}
//                         >
//                           <i className="bi bi-x-circle me-1"></i>
//                           Cancel
//                         </button>
//                       )}

//                       {booking.status === "accepted" && booking.totalAmount > 0 && booking.paymentStatus === "pending" && (
//                         <button
//                           className="btn btn-success btn-sm rounded-pill"
//                           onClick={() => handlePayNow(booking)}
//                         >
//                           <i className="bi bi-credit-card me-1"></i>
//                           Pay Now
//                         </button>
//                       )}

//                       {booking.paymentStatus === "completed" && booking.status !== "completed" && (
//                         <button
//                           className="btn btn-primary btn-sm rounded-pill"
//                           onClick={() => handleWorkCompleted(booking)}
//                         >
//                           <i className="bi bi-check-circle me-1"></i>
//                           Mark Completed
//                         </button>
//                       )}

//                       {booking.status === "completed" && (
//                         <>
//                           <button
//                             className="btn btn-outline-primary btn-sm rounded-pill"
//                             onClick={() => handleFeedbackOpen(booking)}
//                             disabled={hasFeedback(booking)}
//                             title={hasFeedback(booking) ? "Feedback already submitted" : "Leave feedback"}
//                           >
//                             <i className="bi bi-chat-text me-1"></i>
//                             Feedback
//                           </button>

//                           <button
//                             className="btn btn-outline-danger btn-sm rounded-pill"
//                             onClick={() => handleComplaintOpen(booking)}
//                           >
//                             <i className="bi bi-flag me-1"></i>
//                             Complaint
//                           </button>

//                           <button
//                             className="btn btn-outline-warning btn-sm rounded-pill"
//                             onClick={() => handleRatingOpen(booking)}
//                             disabled={hasRating(booking)}
//                             title={hasRating(booking) ? "Already rated" : "Rate worker"}
//                           >
//                             <i className="bi bi-star me-1"></i>
//                             Rate
//                           </button>
//                         </>
//                       )}

//                       <button
//                         className="btn btn-outline-secondary btn-sm rounded-pill"
//                         onClick={() => { setSelectedBooking(booking); setShowDetailsModal(true); }}
//                       >
//                         <i className="bi bi-eye me-1"></i>
//                         Details
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {/* Payment Modal */}
//       {showPaymentModal && bookingToPay && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-success text-white">
//                 <h5 className="modal-title fw-bold">
//                   <i className="bi bi-credit-card me-2"></i>
//                   Confirm Payment
//                 </h5>
//                 <button type="button" className="btn-close btn-close-white" onClick={() => setShowPaymentModal(false)} />
//               </div>
//               <div className="modal-body p-4 text-center">
//                 <div className="payment-amount mb-3">
//                   <h2 className="text-success fw-bold">₹{bookingToPay.totalAmount}</h2>
//                   <p className="text-muted">Total Amount</p>
//                 </div>
//                 <p>Pay to <strong>{bookingToPay.worker?.name}</strong> for services rendered?</p>
//               </div>
//               <div className="modal-footer border-top-0 bg-light">
//                 <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => { setShowPaymentModal(false); setBookingToPay(null); }}>Cancel</button>
//                 <button className="btn btn-success rounded-pill px-4" onClick={doPayment}>
//                   <i className="bi bi-lock-fill me-2"></i>
//                   Pay Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Details Modal */}
//       {showDetailsModal && selectedBooking && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
//           <div className="modal-dialog modal-dialog-centered modal-lg">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-primary text-white">
//                 <h5 className="modal-title fw-bold">
//                   <i className="bi bi-info-circle me-2"></i>
//                   Booking Details
//                 </h5>
//                 <button type="button" className="btn-close btn-close-white" onClick={() => setShowDetailsModal(false)} />
//               </div>
//               <div className="modal-body p-4">
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <h6 className="fw-semibold text-muted mb-2">Worker Information</h6>
//                     <div className="d-flex align-items-center mb-3">
//                       <img
//                         src={selectedBooking.worker?.image ? `http://localhost:8000/uploads/${selectedBooking.worker.image}` : "/default-avatar.png"}
//                         alt={selectedBooking.worker?.name}
//                         className="rounded-circle me-3"
//                         width="60"
//                         height="60"
//                       />
//                       <div>
//                         <h6 className="fw-bold mb-1">{selectedBooking.worker?.name}</h6>
//                         <p className="text-muted mb-0">{selectedBooking.worker?.jobTitle}</p>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <h6 className="fw-semibold text-muted mb-2">Service Details</h6>
//                     <p><strong>Date:</strong> {formatDate(selectedBooking.date)}</p>
//                     <p><strong>Time:</strong> {selectedBooking.time}</p>
//                     <p><strong>Status:</strong> <span className={`badge ${getStatusBadge(selectedBooking.status).class}`}>{selectedBooking.status}</span></p>
//                   </div>
//                   <div className="col-12">
//                     <h6 className="fw-semibold text-muted mb-2">Work Description</h6>
//                     <div className="bg-light p-3 rounded-3">
//                       <p className="mb-0">{selectedBooking.workDescription}</p>
//                     </div>
//                   </div>
//                   {selectedBooking.address && (
//                     <div className="col-12">
//                       <h6 className="fw-semibold text-muted mb-2">Service Address</h6>
//                       <p className="mb-0">{selectedBooking.address}</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="modal-footer border-top-0 bg-light">
//                 <button className="btn btn-primary rounded-pill px-4" onClick={() => setShowDetailsModal(false)}>Close</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Cancel Modal */}
//       {showCancelModal && bookingToCancel && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-danger text-white">
//                 <h5 className="modal-title fw-bold">
//                   <i className="bi bi-exclamation-triangle me-2"></i>
//                   Cancel Booking
//                 </h5>
//                 <button type="button" className="btn-close btn-close-white" onClick={() => setShowCancelModal(false)} />
//               </div>
//               <div className="modal-body p-4 text-center">
//                 <i className="bi bi-x-circle display-4 text-danger mb-3"></i>
//                 <p>Are you sure you want to cancel booking with <strong>{bookingToCancel.worker?.name}</strong>?</p>
//                 <p className="text-muted small">This action cannot be undone.</p>
//               </div>
//               <div className="modal-footer border-top-0 bg-light">
//                 <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>Keep Booking</button>
//                 <button className="btn btn-danger rounded-pill px-4" onClick={handleConfirmCancel}>
//                   <i className="bi bi-x-circle me-2"></i>
//                   Confirm Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Feedback Modal */}
//       {showFeedbackModal && activeBooking && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-info text-white">
//                 <h5 className="modal-title fw-bold">
//                   <i className="bi bi-chat-text me-2"></i>
//                   Leave Feedback
//                 </h5>
//                 <button type="button" className="btn-close btn-close-white" onClick={() => setShowFeedbackModal(false)} />
//               </div>
//               <div className="modal-body p-4">
//                 <p className="mb-3">Share your experience with <strong>{activeBooking.worker?.name}</strong></p>
//                 <textarea
//                   className="form-control rounded-3"
//                   rows="5"
//                   placeholder="What did you like about the service? Any suggestions for improvement?"
//                   value={feedbackText}
//                   onChange={(e) => setFeedbackText(e.target.value)}
//                 />
//               </div>
//               <div className="modal-footer border-top-0 bg-light">
//                 <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowFeedbackModal(false)}>Cancel</button>
//                 <button className="btn btn-success rounded-pill px-4" onClick={submitFeedback}>Submit Feedback</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Complaint Modal */}
//       {showComplaintModal && activeBooking && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-warning text-dark">
//                 <h5 className="modal-title fw-bold">
//                   <i className="bi bi-flag me-2"></i>
//                   Register Complaint
//                 </h5>
//                 <button type="button" className="btn-close" onClick={() => setShowComplaintModal(false)} />
//               </div>
//               <div className="modal-body p-4">
//                 <p className="mb-3">Report an issue with <strong>{activeBooking.worker?.name}</strong></p>
//                 <textarea
//                   className="form-control rounded-3"
//                   rows="5"
//                   placeholder="Please describe the issue in detail..."
//                   value={complaintText}
//                   onChange={(e) => setComplaintText(e.target.value)}
//                 />
//               </div>
//               <div className="modal-footer border-top-0 bg-light">
//                 <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowComplaintModal(false)}>Cancel</button>
//                 <button className="btn btn-danger rounded-pill px-4" onClick={submitComplaint}>Submit Complaint</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Rating Modal */}
//       {showRatingModal && activeBooking && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg">
//               <div className="modal-header bg-warning text-dark">
//                 <h5 className="modal-title fw-bold">
//                   <i className="bi bi-star me-2"></i>
//                   Rate Worker
//                 </h5>
//                 <button type="button" className="btn-close" onClick={() => setShowRatingModal(false)} />
//               </div>
//               <div className="modal-body p-4 text-center">
//                 <p className="mb-4">How would you rate <strong>{activeBooking.worker?.name}</strong>'s service?</p>
//                 <div className="rating-stars mb-4">
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <button
//                       key={star}
//                       className={`star-btn ${ratingValue >= star ? 'active' : ''}`}
//                       onClick={() => setRatingValue(star)}
//                     >
//                       ★
//                     </button>
//                   ))}
//                 </div>
//                 <p className="text-muted small">Selected: {ratingValue} out of 5 stars</p>
//               </div>
//               <div className="modal-footer border-top-0 bg-light">
//                 <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowRatingModal(false)}>Cancel</button>
//                 <button className="btn btn-success rounded-pill px-4" onClick={submitRating}>Submit Rating</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default BookingHistory;



import React, { useState, useEffect } from "react";
import api from "../../api";
import "./BookingHistory.css";

function BookingHistory({ user, onMessage = (m) => alert(m), onTabChange }) {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [loading, setLoading] = useState(true);

  // modals & selected booking
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState(null);

  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [bookingToPay, setBookingToPay] = useState(null);

  // feedback / complaint / rating modal states
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showComplaintModal, setShowComplaintModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);

  const [activeBooking, setActiveBooking] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [complaintText, setComplaintText] = useState("");
  const [ratingValue, setRatingValue] = useState(5);

  // Helper to refresh bookings from server
  const fetchBookings = async () => {
    try {
      setLoading(true);
      if (!user || !user._id) {
        onMessage("❌ User not logged in.");
        setLoading(false);
        return;
      }
      const res = await api.get(`/booking/user/${user._id}`);
      if (res.data?.success) {
        setBookings(res.data.data);
        console.log(res);

      } else {
        onMessage("❌ Failed to fetch bookings.");
      }
    } catch (err) {
      console.error(err);
      onMessage("❌ Error fetching bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // apply frontend filter whenever bookings or filterStatus changes
  useEffect(() => {
    if (filterStatus) {
      setFilteredBookings(bookings.filter((b) => b.status === filterStatus));
    } else {
      setFilteredBookings(bookings);
    }
  }, [bookings, filterStatus]);

  // small utilities
  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { class: "bg-success", icon: "bi-check-circle" },
      accepted: { class: "bg-primary", icon: "bi-clock" },
      pending: { class: "bg-warning", icon: "bi-hourglass" },
      cancelled: { class: "bg-danger", icon: "bi-x-circle" },
      rejected: { class: "bg-secondary", icon: "bi-slash-circle" }
    };
    const config = statusConfig[status] || { class: "bg-secondary", icon: "bi-question-circle" };
    return { class: config.class, icon: config.icon };
  };

  // Cancel
  const handleCancelClick = (id) => {
    const b = bookings.find((x) => x._id === id);
    setBookingToCancel(b);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    if (!bookingToCancel) return;
    try {
      const res = await api.put(`/booking/${bookingToCancel._id}/status`, { status: "cancelled" });
      if (res.data.success) {
        setBookings((prev) => prev.map((b) => (b._id === bookingToCancel._id ? { ...b, status: "cancelled" } : b)));
        onMessage("❌ Booking cancelled");
      }
    } catch (err) {
      console.error(err);
      onMessage("❌ Cancel failed");
    } finally {
      setShowCancelModal(false);
      setBookingToCancel(null);
    }
  };

  // Payment
  const handlePayNow = (booking) => {
    setBookingToPay(booking);
    setShowPaymentModal(true);
  };

  const doPayment = async () => {
    if (!bookingToPay) return;
    try {
      const res = await api.put(`/booking/${bookingToPay._id}/payment`);
      if (res.data.success) {
        setBookings((prev) => prev.map((b) => (b._id === bookingToPay._id ? { ...b, paymentStatus: "completed" } : b)));
        onMessage("💰 Payment completed");
      }
    } catch (err) {
      console.error(err);
      onMessage("❌ Payment failed");
    } finally {
      setShowPaymentModal(false);
      setBookingToPay(null);
    }
  };

  // Work Completed
  const handleWorkCompleted = async (booking) => {
    try {
      const res = await api.put(`/booking/${booking._id}/status`, { status: "completed" });
      if (res.data.success) {
        setBookings((prev) => prev.map((b) => (b._id === booking._id ? { ...b, status: "completed" } : b)));
        onMessage("✅ Marked completed");
      }
    } catch (err) {
      console.error(err);
      onMessage("❌ Update failed");
    }
  };

  // Feedback, Complaint, Rating flows
  const handleFeedbackOpen = (booking) => {
    setActiveBooking(booking);
    setFeedbackText("");
    setShowFeedbackModal(true);
  };

  const submitFeedback = async () => {
    if (!activeBooking) return;
    if (!feedbackText.trim()) return onMessage("Please enter feedback");

    try {
      const payload = {
        userId: user._id,
        workerId: activeBooking.worker._id,
        bookingId: activeBooking._id,
        text: feedbackText.trim(),
      };
      const res = await api.post(`/booking/${activeBooking._id}/feedback`, payload);

      if (res.data.success) {
        onMessage("✅ Feedback saved");
        setBookings((prev) => prev.map((b) => (b._id === activeBooking._id ? { ...b, _hasFeedback: true } : b)));
        setShowFeedbackModal(false);
        setActiveBooking(null);
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Failed to submit feedback";
      onMessage(`❌ ${msg}`);
    }
  };

  const handleComplaintOpen = (booking) => {
    setActiveBooking(booking);
    setComplaintText("");
    setShowComplaintModal(true);
  };

  const submitComplaint = async () => {
    if (!activeBooking) return;
    if (!complaintText.trim()) return onMessage("Please enter complaint");

    try {
      const payload = {
        userId: user._id,
        workerId: activeBooking.worker._id,
        bookingId: activeBooking._id,
        text: complaintText.trim(),
      };

      const res = await api.post(`/booking/${activeBooking._id}/complaint`, payload);

      if (res.data.success) {
        onMessage("✅ Complaint submitted");
        setShowComplaintModal(false);
        setActiveBooking(null);
      }
    } catch (err) {
      console.error(err);
      onMessage("❌ Complaint failed");
    }
  };

  const handleRatingOpen = (booking) => {
    setActiveBooking(booking);
    setRatingValue(5);
    setShowRatingModal(true);
  };

  const submitRating = async () => {
    if (!activeBooking) return;
    try {
      const payload = {
        userId: user._id,
        workerId: activeBooking.worker._id,
        rating: Number(ratingValue),
      };
      const res = await api.post(`/booking/${activeBooking._id}/rating`, payload);

      if (res.data.success) {
        onMessage("⭐ Rating saved");
        setBookings((prev) => prev.map((b) => (b._id === activeBooking._id ? { ...b, _hasRating: true } : b)));
        if (res.data.updatedWorker) {
          setBookings((prev) =>
            prev.map((bk) =>
              bk.worker && bk.worker._id === res.data.updatedWorker._id
                ? { ...bk, worker: { ...bk.worker, avgRating: res.data.updatedWorker.avgRating, ratingCount: res.data.updatedWorker.ratingCount } }
                : bk
            )
          );
        }
        setShowRatingModal(false);
        setActiveBooking(null);
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Failed to submit rating";
      onMessage(`❌ ${msg}`);
    }
  };

  const hasFeedback = (booking) => booking._hasFeedback || booking._feedbackExists || false;
  const hasRating = (booking) => booking._hasRating || booking._ratingExists || false;

  // counts for filter buttons
  const statusCounts = {
    All: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    accepted: bookings.filter((b) => b.status === "accepted").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
    rejected: bookings.filter((b) => b.status === "rejected").length,
  };

  if (loading) {
    return (
      <div className="booking-history-container">
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-history-container">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm bg-primary text-white">
            <div className="card-body py-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h2 className="mb-2 fw-bold">
                    <i className="bi bi-clock-history me-3"></i>
                    Booking History
                  </h2>
                  <p className="mb-0 opacity-90">
                    Manage and track all your service bookings in one place
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <div className="bookings-count bg-black bg-opacity-20 rounded-pill px-3 py-2 d-inline-block">
                    <span className="fw-bold">{bookings.length}</span> Total Bookings
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h6 className="fw-semibold text-muted mb-3">Filter by Status:</h6>
                  <div className="filter-buttons d-flex flex-wrap gap-2">
                    <button
                      className={`filter-btn ${!filterStatus ? 'active' : ''}`}
                      onClick={() => setFilterStatus("")}
                    >
                      <span className="filter-text">All</span>
                      <span className="filter-count">{statusCounts.All}</span>
                    </button>

                    <button
                      className={`filter-btn ${filterStatus === "pending" ? 'active' : ''}`}
                      onClick={() => setFilterStatus("pending")}
                    >
                      <span className="filter-text">Pending</span>
                      <span className="filter-count">{statusCounts.pending}</span>
                    </button>

                    <button
                      className={`filter-btn ${filterStatus === "accepted" ? 'active' : ''}`}
                      onClick={() => setFilterStatus("accepted")}
                    >
                      <span className="filter-text">Accepted</span>
                      <span className="filter-count">{statusCounts.accepted}</span>
                    </button>

                    <button
                      className={`filter-btn ${filterStatus === "completed" ? 'active' : ''}`}
                      onClick={() => setFilterStatus("completed")}
                    >
                      <span className="filter-text">Completed</span>
                      <span className="filter-count">{statusCounts.completed}</span>
                    </button>

                    <button
                      className={`filter-btn ${filterStatus === "cancelled" ? 'active' : ''}`}
                      onClick={() => setFilterStatus("cancelled")}
                    >
                      <span className="filter-text">Cancelled</span>
                      <span className="filter-count">{statusCounts.cancelled}</span>
                    </button>
                  </div>
                </div>
                <div className="col-md-4 text-md-end">
                  <button
                    className="btn btn-outline-primary rounded-pill px-4"
                    onClick={fetchBookings}
                  >
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    Refresh
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings Grid */}
      <div className="row">
        {filteredBookings.length === 0 ? (
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <i className="bi bi-calendar-x display-1 text-muted mb-3"></i>
                <h4 className="text-muted mb-3">No Bookings Found</h4>
                <p className="text-muted mb-4">
                  {filterStatus ? `No ${filterStatus} bookings found.` : "You haven't made any bookings yet."}
                </p>
                {filterStatus && (
                  <button
                    className="btn btn-primary rounded-pill px-4"
                    onClick={() => setFilterStatus("")}
                  >
                    View All Bookings
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          filteredBookings.map((booking) => {
            const statusConfig = getStatusBadge(booking.status);
            return (
              <div key={booking._id} className="col-xl-6 col-lg-12 mb-4">
                <div className="booking-card card border-0 shadow-sm h-100 hover-lift">
                  <div className="card-body p-4">
                    {/* Header Section */}
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="d-flex align-items-center">
                        <div className="worker-avatar me-3">
                          <img
                            src={booking.worker?.image ? `http://localhost:8000/uploads/${booking.worker.image}` : "/default-avatar.png"}
                            alt={booking.worker?.name}
                            className="avatar-img"
                          />
                        </div>
                        <div>
                          <h5 className="worker-name mb-1 fw-bold">{booking.worker?.name}</h5>
                          <p className="worker-role text-muted mb-0 small">{booking.worker?.jobTitle}</p>
                        </div>
                      </div>
                      <div className="text-end">
                        <span className={`status-badge ${statusConfig.class}`}>
                          <i className={`${statusConfig.icon} me-1`}></i>
                          {booking.status}
                        </span>
                        <div className="booking-date mt-1">
                          <small className="text-muted">
                            <i className="bi bi-calendar3 me-1"></i>
                            {formatDate(booking.date)}
                          </small>
                        </div>
                        <div className="booking-time">
                          <small className="text-muted">
                            <i className="bi bi-clock me-1"></i>
                            {booking.time}
                          </small>
                        </div>
                      </div>
                    </div>

                    {/* Work Description */}
                    <div className="work-description mb-3">
                      <p className="mb-2 text-dark">{booking.workDescription}</p>
                    </div>

                    {/* Pricing & Duration */}
                    <div className="booking-details row g-2 mb-3">
                      <div className="col-6">
                        <div className="detail-item">
                          <small className="text-muted">Hourly Rate</small>
                          <div className="fw-semibold">₹{booking.worker?.hourlyRate || 0}/hr</div>
                        </div>
                      </div>
                      {booking.status === "accepted" && booking.totalAmount > 0 && (
                        <div className="col-6">
                          <div className="detail-item text-end">
                            <small className="text-muted">Total Amount</small>
                            <div className="fw-bold text-success fs-5">₹{booking.totalAmount}</div>
                          </div>
                        </div>
                      )}
                      {booking.duration && (
                        <div className="col-6">
                          <div className="detail-item">
                            <small className="text-muted">Duration</small>
                            <div className="fw-semibold">{booking.duration} hours</div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="action-buttons d-flex flex-wrap gap-2">
                      {booking.status === "pending" && (
                        <button
                          className="btn btn-outline-danger btn-sm rounded-pill"
                          onClick={() => handleCancelClick(booking._id)}
                        >
                          <i className="bi bi-x-circle me-1"></i>
                          Cancel
                        </button>
                      )}

                      {booking.status === "accepted" && booking.totalAmount > 0 && booking.paymentStatus === "pending" && (
                        <button
                          className="razorpay-button"
                          onClick={() => handlePayNow(booking)}
                        >
                          <img 
                            src="https://razorpay.com/assets/razorpay-logo.svg" 
                            alt="Razorpay" 
                            className="razorpay-logo-img"
                          />
                          <span>Pay ₹{booking.totalAmount}</span>
                        </button>
                      )}

                      {booking.paymentStatus === "completed" && booking.status !== "completed" && (
                        <button
                          className="btn btn-primary btn-sm rounded-pill"
                          onClick={() => handleWorkCompleted(booking)}
                        >
                          <i className="bi bi-check-circle me-1"></i>
                          Mark Completed
                        </button>
                      )}

                      {booking.status === "completed" && (
                        <>
                          <button
                            className="btn btn-outline-primary btn-sm rounded-pill"
                            onClick={() => handleFeedbackOpen(booking)}
                            disabled={hasFeedback(booking)}
                            title={hasFeedback(booking) ? "Feedback already submitted" : "Leave feedback"}
                          >
                            <i className="bi bi-chat-text me-1"></i>
                            Feedback
                          </button>

                          <button
                            className="btn btn-outline-danger btn-sm rounded-pill"
                            onClick={() => handleComplaintOpen(booking)}
                          >
                            <i className="bi bi-flag me-1"></i>
                            Complaint
                          </button>

                          <button
                            className="btn btn-outline-warning btn-sm rounded-pill"
                            onClick={() => handleRatingOpen(booking)}
                            disabled={hasRating(booking)}
                            title={hasRating(booking) ? "Already rated" : "Rate worker"}
                          >
                            <i className="bi bi-star me-1"></i>
                            Rate
                          </button>
                        </>
                      )}

                      <button
                        className="btn btn-outline-secondary btn-sm rounded-pill"
                        onClick={() => { setSelectedBooking(booking); setShowDetailsModal(true); }}
                      >
                        <i className="bi bi-eye me-1"></i>
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Razorpay Payment Modal */}
      {showPaymentModal && bookingToPay && (
        <div className="modal fade show d-block razorpay-modal-overlay" style={{ backgroundColor: "rgba(0,0,0,0.6)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered razorpay-modal-dialog">
            <div className="modal-content razorpay-modal-content">
              {/* Header with Razorpay logo */}
              <div className="razorpay-modal-header">
                <img 
                  src="https://razorpay.com/assets/razorpay-logo.svg" 
                  alt="Razorpay" 
                  className="razorpay-modal-logo"
                />
                <button type="button" className="razorpay-modal-close" onClick={() => setShowPaymentModal(false)}>×</button>
              </div>

              {/* Payment Details */}
              <div className="razorpay-payment-info">
                <div className="razorpay-payee-details">
                  <div className="razorpay-payee-row">
                    <span className="razorpay-label">Paying to</span>
                    <span className="razorpay-value">{bookingToPay.worker?.name}</span>
                  </div>
                  <div className="razorpay-payee-row">
                    <span className="razorpay-label">Amount</span>
                    <span className="razorpay-value razorpay-amount">₹{bookingToPay.totalAmount}</span>
                  </div>
                  <div className="razorpay-payee-row">
                    <span className="razorpay-label">Service</span>
                    <span className="razorpay-value">{bookingToPay.worker?.jobTitle}</span>
                  </div>
                  <div className="razorpay-payee-row">
                    <span className="razorpay-label">Date</span>
                    <span className="razorpay-value">{formatDate(bookingToPay.date)}</span>
                  </div>
                </div>

                {/* Test Card Details Section */}
                {/* <div className="razorpay-test-card">
                  <div className="razorpay-test-card-title">Test Card Details:</div>
                  <div className="razorpay-card-number">
                    4 2 6 8  4 2 6 8  4 2 6 8  4 2 6 8
                  </div>
                  <div className="razorpay-card-footer">
                    <span>12/25</span>
                    <span>123</span>
                  </div>
                </div> */}

                {/* Hourly Rate Info */}
                <div className="razorpay-rate-info">
                  ₹{bookingToPay.worker?.hourlyRate || 0}/hr
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="razorpay-modal-footer">
                <button className="razorpay-cancel-btn" onClick={() => { setShowPaymentModal(false); setBookingToPay(null); }}>
                  Cancel
                </button>
                <button className="razorpay-pay-btn" onClick={doPayment}>
                  Pay ₹{bookingToPay.totalAmount} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-info-circle me-2"></i>
                  Booking Details
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowDetailsModal(false)} />
              </div>
              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-md-6">
                    <h6 className="fw-semibold text-muted mb-2">Worker Information</h6>
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={selectedBooking.worker?.image ? `http://localhost:8000/uploads/${selectedBooking.worker.image}` : "/default-avatar.png"}
                        alt={selectedBooking.worker?.name}
                        className="rounded-circle me-3"
                        width="60"
                        height="60"
                      />
                      <div>
                        <h6 className="fw-bold mb-1">{selectedBooking.worker?.name}</h6>
                        <p className="text-muted mb-0">{selectedBooking.worker?.jobTitle}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-semibold text-muted mb-2">Service Details</h6>
                    <p><strong>Date:</strong> {formatDate(selectedBooking.date)}</p>
                    <p><strong>Time:</strong> {selectedBooking.time}</p>
                    <p><strong>Status:</strong> <span className={`badge ${getStatusBadge(selectedBooking.status).class}`}>{selectedBooking.status}</span></p>
                  </div>
                  <div className="col-12">
                    <h6 className="fw-semibold text-muted mb-2">Work Description</h6>
                    <div className="bg-light p-3 rounded-3">
                      <p className="mb-0">{selectedBooking.workDescription}</p>
                    </div>
                  </div>
                  {selectedBooking.address && (
                    <div className="col-12">
                      <h6 className="fw-semibold text-muted mb-2">Service Address</h6>
                      <p className="mb-0">{selectedBooking.address}</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="modal-footer border-top-0 bg-light">
                <button className="btn btn-primary rounded-pill px-4" onClick={() => setShowDetailsModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Modal */}
      {showCancelModal && bookingToCancel && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  Cancel Booking
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowCancelModal(false)} />
              </div>
              <div className="modal-body p-4 text-center">
                <i className="bi bi-x-circle display-4 text-danger mb-3"></i>
                <p>Are you sure you want to cancel booking with <strong>{bookingToCancel.worker?.name}</strong>?</p>
                <p className="text-muted small">This action cannot be undone.</p>
              </div>
              <div className="modal-footer border-top-0 bg-light">
                <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>Keep Booking</button>
                <button className="btn btn-danger rounded-pill px-4" onClick={handleConfirmCancel}>
                  <i className="bi bi-x-circle me-2"></i>
                  Confirm Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && activeBooking && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-info text-white">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-chat-text me-2"></i>
                  Leave Feedback
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowFeedbackModal(false)} />
              </div>
              <div className="modal-body p-4">
                <p className="mb-3">Share your experience with <strong>{activeBooking.worker?.name}</strong></p>
                <textarea
                  className="form-control rounded-3"
                  rows="5"
                  placeholder="What did you like about the service? Any suggestions for improvement?"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />
              </div>
              <div className="modal-footer border-top-0 bg-light">
                <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowFeedbackModal(false)}>Cancel</button>
                <button className="btn btn-success rounded-pill px-4" onClick={submitFeedback}>Submit Feedback</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Complaint Modal */}
      {showComplaintModal && activeBooking && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-warning text-dark">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-flag me-2"></i>
                  Register Complaint
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowComplaintModal(false)} />
              </div>
              <div className="modal-body p-4">
                <p className="mb-3">Report an issue with <strong>{activeBooking.worker?.name}</strong></p>
                <textarea
                  className="form-control rounded-3"
                  rows="5"
                  placeholder="Please describe the issue in detail..."
                  value={complaintText}
                  onChange={(e) => setComplaintText(e.target.value)}
                />
              </div>
              <div className="modal-footer border-top-0 bg-light">
                <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowComplaintModal(false)}>Cancel</button>
                <button className="btn btn-danger rounded-pill px-4" onClick={submitComplaint}>Submit Complaint</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rating Modal */}
      {showRatingModal && activeBooking && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-warning text-dark">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-star me-2"></i>
                  Rate Worker
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowRatingModal(false)} />
              </div>
              <div className="modal-body p-4 text-center">
                <p className="mb-4">How would you rate <strong>{activeBooking.worker?.name}</strong>'s service?</p>
                <div className="rating-stars mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`star-btn ${ratingValue >= star ? 'active' : ''}`}
                      onClick={() => setRatingValue(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <p className="text-muted small">Selected: {ratingValue} out of 5 stars</p>
              </div>
              <div className="modal-footer border-top-0 bg-light">
                <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowRatingModal(false)}>Cancel</button>
                <button className="btn btn-success rounded-pill px-4" onClick={submitRating}>Submit Rating</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingHistory;