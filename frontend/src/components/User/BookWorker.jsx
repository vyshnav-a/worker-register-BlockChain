


import React, { useState, useEffect } from "react";
import api from "../../api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./BookWorker.css";

function BookWorker({ user, onMessage }) {
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    date: "",
    time: "",
    address: user?.address || "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [workersLoading, setWorkersLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("distance");
const [reviews, setReviews] = useState([]);
const [reviewsLoading, setReviewsLoading] = useState(false);
const [reviewWorker, setReviewWorker] = useState(null);
  // Distance Function
  function getDistance(lat1, lon1, lat2, lon2) {
    const toRad = (x) => (x * Math.PI) / 180;
    const R = 6371;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  useEffect(() => {
    fetchWorkers();
  }, []);

  // Fetch workers
  const fetchWorkers = async () => {
    try {
      const response = await api.get("/workers");
      console.log(response);
      
      const userLat = Number(user.latitude);
      const userLong = Number(user.longitude);

      const workersWithDistance = response.data.map((w) => {
        if (!w.location?.latitude) return { ...w, distance: null };

        const dist = getDistance(
          userLat,
          userLong,
          Number(w.location.latitude),
          Number(w.location.longitude)
        );

        return { ...w, distance: dist.toFixed(1) };
      });

      setWorkers(workersWithDistance);
    } catch (err) {
      onMessage("❌ Error loading workers");
    } finally {
      setWorkersLoading(false);
    }
  };
  const handleWorkerSelect = async (worker) => {
  setReviewWorker(worker);
  setReviewsLoading(true);

  try {
    const response = await api.get(`/workers/feedback/${worker._id}`);
    console.log(response);
    
    setReviews(response.data.data || []);
  } catch (error) {
    console.error("Error fetching reviews");
    setReviews([]);
  } finally {
    setReviewsLoading(false);
  }
};

  // Filter and sort workers
  const filteredWorkers = workers
    .filter((worker) =>
      worker.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.skill?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "distance":
          return (a.distance || 999) - (b.distance || 999);
        case "rating":
          return (b.avgRating || 0) - (a.avgRating || 0);
        case "name":
          return a.name?.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        userId: user._id,
        workerId: selectedWorker._id,
        ...bookingForm,
        status: "pending",
      };

      const response = await api.post("/booking", data);

      if (response.data.success) {
        onMessage("✅ Booking request submitted successfully!");
        setSelectedWorker(null);
        setBookingForm({
          date: "",
          time: "",
          address: user?.address || "",
          description: "",
        });
      } else {
        onMessage("❌ Failed to submit booking request.");
      }
    } catch (error) {
      onMessage("❌ Error submitting booking request.");
    } finally {
      setLoading(false);
    }
  };

  const getDistanceBadge = (km) => {
    if (!km) return "distance-badge unknown";
    if (km < 5) return "distance-badge very-close";
    if (km < 15) return "distance-badge close";
    if (km < 30) return "distance-badge moderate";
    return "distance-badge far";
  };

  const renderStars = (rating) => {
    if (!rating) return null;
    return (
      <div className="rating-stars">
        {"★".repeat(Math.floor(rating))}
        {rating % 1 >= 0.5 && "☆"}
        {"☆".repeat(5 - Math.ceil(rating))}
        <span className="rating-text">({rating.toFixed(1)})</span>
      </div>
    );
  };

  return (
    <div className="book-worker-container">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="book-worker-header card border-0 shadow-sm bg-primary text-white">
            <div className="card-body py-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h2 className="mb-2 fw-bold">
                    <i className="bi bi-tools me-3"></i>
                    Find & Book Workers
                  </h2>
                  <p className="mb-0 opacity-90">
                    Discover skilled professionals for your home service needs
                  </p>
                </div>
                <div className="col-md-4 text-md-end">
                  <div className="workers-count bg-black bg-opacity-20 rounded-pill px-3 py-2 d-inline-block">
                    <span className="fw-bold">{filteredWorkers.length}</span> Workers Available
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="row g-3 align-items-end">
                <div className="col-md-8">
                  <label className="form-label fw-semibold text-muted mb-2">
                    <i className="bi bi-search me-2"></i>
                    Search Workers
                  </label>
                  <div className="input-group input-group-lg">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-search text-muted"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      placeholder="Search by name, job title, or skills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-muted mb-2">
                    <i className="bi bi-sort-down me-2"></i>
                    Sort By
                  </label>
                  <select 
                    className="form-select form-select-lg"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="distance">Nearest First</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Alphabetical</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workers Grid */}
      {workersLoading ? (
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <h5 className="text-muted">Loading available workers...</h5>
              </div>
            </div>
          </div>
        </div>
      ) : filteredWorkers.length === 0 ? (
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <i className="bi bi-person-x display-1 text-muted mb-3"></i>
                <h4 className="text-muted mb-3">No Workers Found</h4>
                <p className="text-muted mb-4">
                  {searchTerm ? `No workers match your search for "${searchTerm}"` : 'No workers available at the moment.'}
                </p>
                {searchTerm && (
                  <button 
                    className="btn btn-outline-primary"
                    onClick={() => setSearchTerm('')}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="row">
          {filteredWorkers.map((worker) => (
            <div className="col-xl-4 col-lg-6 col-md-6 mb-4" key={worker._id}>
              <div className="worker-card card border-0 shadow-sm h-100 hover-lift" onClick={() => handleWorkerSelect(worker)}>
                <div className="card-body p-4">
                  {/* Worker Header */}
                  <div className="d-flex align-items-start mb-4">
                    <div className="worker-avatar-container me-3">
                      <img
                        src={
                          worker.image
                            ? `http://localhost:8000/uploads/${worker.image}`
                            : "/default-avatar.png"
                        }
                        className="worker-avatar"
                        alt={worker.name}
                      />
                      <div className={`worker-status ${getDistanceBadge(worker.distance)}`}></div>
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="worker-name mb-1 fw-bold">{worker.name}</h5>
                      <p className="worker-role text-primary mb-2 fw-semibold">{worker.jobTitle}</p>
                     

                      {worker.skill && (
                        <span className="worker-skills badge bg-light text-dark border small">
                          {worker.skill}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Rating and Experience */}
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <div className="worker-rating">
                      <p className="worker-role text-primary mb-2 fw-semibold">{worker. permanentAddress}</p>
                      <p className="worker-role text-primary mb-2 fw-semibold">{worker. phone}</p>

                        {worker.avgRating ? (
                          <>
                            <div className="text-warning mb-1">
                              {renderStars(worker.avgRating)}
                            </div>
                            <small className="text-muted">{worker.avgRating.toFixed(1)}/5</small>
                          </>
                        ) : (
                          <span className="text-muted small">No ratings yet</span>
                        )}
                      </div>
                    </div>
                    <div className="col-6 text-end">
                      {worker.experience && (
                        <div className="worker-experience">
                          <i className="bi bi-award text-primary me-1"></i>
                          <small className="text-muted">{worker.experience}</small>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Distance and Pricing */}
                  <div className="row g-2 align-items-center mb-4">
                    <div className="col-6">
                      <div className="worker-distance">
                        <i className="bi bi-geo-alt me-1 text-muted"></i>
                        <span className={getDistanceBadge(worker.distance)}>
                          {worker.distance ? `${worker.distance} km away` : 'Distance unknown'}
                        </span>
                      </div>
                    </div>
                    <div className="col-6 text-end">
                      {worker.hourlyRate && (
                        <div className="worker-rate">
                          <strong className="text-success">₹{worker.hourlyRate}</strong>
                          <small className="text-muted">/hour</small>
                        </div>
                      )}
                    </div>
                  </div>
<div className="d-flex gap-2">
                  {/* Action Button */}
                  <button
                    className="btn btn-primary w-100 py-2 fw-semibold book-btn"
                    onClick={() => setSelectedWorker(worker)}
                  >
                    <i className="bi bi-calendar-check me-2"></i>
                    Book Now
                  </button>
                    <button
    className="btn btn-outline-warning w-100 fw-semibold"
    onClick={(e) => {
      e.stopPropagation();
      handleWorkerSelect(worker);
    }}
  >
    <i className="bi bi-star me-2"></i>
    Reviews
  </button>
  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
{reviewWorker && (
  <div 
    className="modal fade show d-block"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-lg modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header bg-warning">
          <h5 className="modal-title">
            Ratings & Reviews - {reviewWorker.name}
          </h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setReviewWorker(null)}
          ></button>
        </div>

        <div className="modal-body">
          {reviewsLoading ? (
            <div className="text-center">
              <div className="spinner-border text-warning"></div>
            </div>
          ) : reviews.length === 0 ? (
            <p className="text-muted">No reviews yet</p>
          ) : (
            reviews.map((review) => (
              <div key={review._id} className="border-bottom mb-3 pb-2">
                <strong>{review.userId.firstName}</strong>
                <div className="text-warning">
                  {"★".repeat(review.rating)}
                </div>
                <p className="text-muted small">{review.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  </div>
)}
    
{selectedWorker && (
  <div 
    className="modal fade show d-block" 
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }} 
    tabIndex="-1"
    aria-modal="true"
    role="dialog"
  >
    <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
      <div className="modal-content border-0 shadow-lg">
        <div className="modal-header bg-primary text-white">
          <div className="modal-title">
            <h5 className="mb-1 fw-bold">
              <i className="bi bi-calendar-plus me-2"></i>
              Book Service
            </h5>
            <p className="mb-0 opacity-90 small">
              with {selectedWorker.name} - {selectedWorker.jobTitle}
            </p>
          </div>
          <button 
            type="button" 
            className="btn-close btn-close-white" 
            onClick={() => setSelectedWorker(null)}
            aria-label="Close"
          ></button>
        </div>

        <div className="modal-body p-4">
          <form onSubmit={handleBookingSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-calendar-date me-2"></i>
                        Service Date
                      </label>
                      <input
                        type="date"
                        className="form-control form-control-lg"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={bookingForm.date}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, date: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-clock me-2"></i>
                        Preferred Time
                      </label>
                      <input
                        type="time"
                        className="form-control form-control-lg"
                        required
                        value={bookingForm.time}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, time: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-geo-alt me-2"></i>
                        Service Address
                      </label>
                      <textarea
                        className="form-control"
                        rows="3"
                        required
                        placeholder="Enter complete address where service is needed..."
                        value={bookingForm.address}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, address: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-card-text me-2"></i>
                        Work Description
                      </label>
                      <textarea
                        className="form-control"
                        rows="4"
                        required
                        placeholder="Describe the work you need to be done in detail..."
                        value={bookingForm.description}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            description: e.target.value,
                          })
                        }
                      />
                      <small className="text-muted mt-1">
                        Be specific about your requirements to help the worker understand your needs better.
                      </small>
                    </div>
                  </div>

                  <div className="modal-footer border-top-0 bg-light mt-4">
                    <button 
                      type="button"
                      className="btn btn-outline-secondary rounded-pill px-4"
                      onClick={() => setSelectedWorker(null)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary rounded-pill px-4"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-2"></i>
                          Confirm Booking
                        </>
                      )}
                    </button>
                  </div>
                </form>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default BookWorker;
