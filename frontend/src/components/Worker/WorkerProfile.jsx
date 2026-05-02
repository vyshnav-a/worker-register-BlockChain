// import React, { useEffect, useState } from "react";
// import "./WorkerProfile.css";
// import api from "../../api";

// export default function WorkerProfile() {
//   const [worker, setWorker] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [showEditModal, setShowEditModal] = useState(false);
//   const [editData, setEditData] = useState({});
//   const [imagePreview, setImagePreview] = useState("");
//   const [newImageFile, setNewImageFile] = useState(null);

//   // worker id in localStorage
//   const wId = localStorage.getItem("worker_logId");

//   useEffect(() => {
//     fetchWorkerProfile();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const fetchWorkerProfile = async () => {
//     setLoading(true);
//     try {
//       const { data } = await api.get(`/workers/home/${wId}`);
//       // Backend returns worker object in data
//       setWorker(data);

//       // ensure location object exists
//       if (!data.location) data.location = { name: "", latitude: "", longitude: "" };

//       localStorage.setItem("workerID", data._id);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to fetch profile.");
//       console.error("Fetch worker error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // open edit modal and prefill editData + preview
//   const openEditModal = (w) => {
//     // ensure location fields present
//     const location = w.location || { name: "", latitude: "", longitude: "" };

//     setEditData({
//       ...w,
//       location: {
//         name: location.name || "",
//         latitude: location.latitude || "",
//         longitude: location.longitude || "",
//       },
//     });

//     setImagePreview(w.image ? `http://localhost:8000/uploads/${w.image}` : "");
//     setNewImageFile(null);
//     setShowEditModal(true);
//   };

//   // handle standard top-level text inputs (not location nested ones)
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     // we treat location fields separately (they use inline handlers below)
//     setEditData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // image selection
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setNewImageFile(file);
//     setImagePreview(URL.createObjectURL(file));
//   };

//   // update location name manually
//   const handleLocationNameChange = (e) => {
//     const name = e.target.value;
//     setEditData((prev) => ({
//       ...prev,
//       location: {
//         ...prev.location,
//         name,
//       },
//     }));
//   };

//   // update latitude / longitude manually
//   const handleLocationLatChange = (e) => {
//     const latitude = e.target.value;
//     setEditData((prev) => ({
//       ...prev,
//       location: {
//         ...prev.location,
//         latitude,
//       },
//     }));
//   };
//   const handleLocationLonChange = (e) => {
//     const longitude = e.target.value;
//     setEditData((prev) => ({
//       ...prev,
//       location: {
//         ...prev.location,
//         longitude,
//       },
//     }));
//   };

//   // Use current device location to fill latitude & longitude only (Option 1)
//   const getCurrentLocation = () => {
//     if (!navigator.geolocation) {
//       return alert("Geolocation is not supported by your browser.");
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;

//         // only set latitude & longitude, don't modify location.name
//         setEditData((prev) => ({
//           ...prev,
//           location: {
//             ...prev.location,
//             latitude: String(latitude),
//             longitude: String(longitude),
//           },
//         }));

//         alert("Latitude and longitude filled from current location.");
//       },
//       (err) => {
//         console.error("Geolocation error:", err);
//         alert("Unable to get current location. Please allow location access.");
//       },
//       { enableHighAccuracy: true, timeout: 10000 }
//     );
//   };



//   const saveProfile = async () => {
//   try {
//     const formData = new FormData();

//     // STEP 1 → Clone data safely (without commonKey)
//     const safeData = { ...editData };

//     // ❗ REMOVE nested fields that should never be updated
//     delete safeData.commonKey;
//     delete safeData.__v;
//     delete safeData.createdAt;
//     delete safeData.updatedAt;

//     // STEP 2 → Append non-location fields
//     Object.keys(safeData).forEach((key) => {
//       if (key === "location") return; // handled separately
//       const value = safeData[key];

//       if (value === undefined || value === null) return;

//       if (typeof value === "object") {
//         formData.append(key, JSON.stringify(value)); // fallback
//       } else {
//         formData.append(key, value);
//       }
//     });

//     // STEP 3 → Append location (always JSON)
//     if (safeData.location) {
//       formData.append("location", JSON.stringify(safeData.location));
//     }

//     // STEP 4 → Append image if changed
//     if (newImageFile) {
//       formData.append("image", newImageFile);
//     }

//     // STEP 5 → API call
//     const response = await api.put(
//       `/workers/${editData._id}/update`,
//       formData,
//       { headers: { "Content-Type": "multipart/form-data" } }
//     );

//     if (response.data.success) {
//       const updated = response.data.data;

//       // Parse location if returned as string
//       if (typeof updated.location === "string") {
//         try {
//           updated.location = JSON.parse(updated.location);
//         } catch {}
//       }

//       setWorker(updated);
//       setShowEditModal(false);
//       alert("Profile updated successfully!");
//     } else {
//       alert(response.data.message || "Update failed.");
//     }
//   } catch (err) {
//     console.error("Save profile error:", err);
//     alert("Update failed. See console for details.");
//   }
// };


//   if (loading) return <p>Loading profile...</p>;
//   if (error) return <p className="text-danger">{error}</p>;
//   if (!worker) return null;

//   return (
//     <div className="container py-4">
//       <div className="main-body">
//         {/* Breadcrumb */}
//         <nav aria-label="breadcrumb" className="main-breadcrumb mb-3">
//           <ol className="breadcrumb">
//             <li className="breadcrumb-item"><a href="/">Home</a></li>
//             <li className="breadcrumb-item">Worker</li>
//             <li className="breadcrumb-item active" aria-current="page">Profile</li>
//           </ol>
//         </nav>

//         <div className="row gutters-sm">

//           {/* LEFT SIDE */}
//           <div className="col-md-4 mb-3">
//             <div className="card">
//               <div className="card-body text-center">
//                 <img
//                   src={worker.image ? `http://localhost:8000/uploads/${worker.image}` : "/default-avatar.png"}
//                   alt="Worker"
//                   className="rounded-circle"
//                   width="150"
//                 />
//                 <div className="mt-3">
//                   <h4>{worker.name}</h4>
//                   <p className="text-secondary">{worker.jobTitle}</p>
//                   <p className="text-muted">{worker.location?.name || worker.permanentAddress}</p>
//                   <span
//                     className={`badge px-3 py-2 ${
//                       worker.commonKey?.verify ? "bg-success" : "bg-warning text-dark"
//                     }`}
//                   >
//                     {worker.commonKey?.verify ? "✅ Verified" : "⏳ Pending"}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Info section */}
//             <div className="card mt-3">
//               <ul className="list-group list-group-flush">
//                 <li className="list-group-item d-flex justify-content-between">
//                   <h6 className="mb-0">Contact</h6>
//                   <span className="text-secondary">{worker.phone}</span>
//                 </li>
//                 <li className="list-group-item d-flex justify-content-between">
//                   <h6 className="mb-0">Aadhaar</h6>
//                   <span className="text-secondary">{worker.aadhaarNumber}</span>
//                 </li>
//                 <li className="list-group-item d-flex justify-content-between">
//                   <h6 className="mb-0">Blockchain Hash</h6>
//                   <span className="text-secondary small">{worker.blockchainHash}</span>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="col-md-8">
//             <div className="card mb-3">
//               <div className="card-body">

//                 <div className="row">
//                   <div className="col-sm-3"><h6 className="mb-0">Full Name</h6></div>
//                   <div className="col-sm-9 text-secondary">{worker.name}</div>
//                 </div>
//                 <hr />

//                 <div className="row">
//                   <div className="col-sm-3"><h6 className="mb-0">Skills</h6></div>
//                   <div className="col-sm-9 text-secondary">{worker.skill}</div>
//                 </div>
//                 <hr />

//                 <div className="row">
//                   <div className="col-sm-3"><h6 className="mb-0">Location</h6></div>
//                   <div className="col-sm-9 text-secondary">{worker.location?.name || worker.permanentAddress}</div>
//                 </div>
//                 <hr />

//                 <div className="row">
//                   <div className="col-sm-12">
//                     <button className="btn btn-info" onClick={() => openEditModal(worker)}>
//                       Edit Profile
//                     </button>
//                   </div>
//                 </div>

//               </div>
//             </div>

//             {/* Quick nav */}
//             <div className="row gutters-sm">
//               {[
//                 { title: "Work History", link: "/WorkerHistory", color: "primary" },
//                 { title: "Payment History", link: "/WorkerPayment", color: "success" },
//                 { title: "Feedback", link: "/Workerfeedback", color: "danger" },
//                 { title: "All Details", link: "/Workerdetails", color: "warning" },
//                 { title: "Request Inbox", link: "/RequestInbox", color: "primary" }
//               ].map((item) => (
//                 <div className="col-sm-6 mb-3" key={item.title}>
//                   <div className="card h-100 text-center">
//                     <div className="card-body d-flex flex-column justify-content-center">
//                       <h6 className="mb-3">{item.title}</h6>
//                       <a href={item.link} className={`btn btn-${item.color}`}>
//                         Go to {item.title}
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* EDIT MODAL */}
//       {showEditModal && editData && (
//         <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog modal-dialog-centered modal-lg">
//             <div className="modal-content">

//               <div className="modal-header">
//                 <h5 className="modal-title">Edit Worker Profile</h5>
//                 <button type="button" className="btn-close" onClick={() => setShowEditModal(false)} />
//               </div>

//               <div className="modal-body">
//                 <div className="row g-3">

//                   {/* IMAGE PREVIEW */}
//                   <div className="col-md-12 text-center mb-3">
//                     <img
//                       src={imagePreview || "/default-avatar.png"}
//                       alt="Preview"
//                       className="rounded-circle"
//                       width="130"
//                       height="130"
//                       style={{ objectFit: "cover", border: "3px solid #ddd" }}
//                     />
//                     <br />
//                     <label className="btn btn-sm btn-secondary mt-2">
//                       Change Image
//                       <input type="file" hidden accept="image/*" onChange={handleImageChange} />
//                     </label>
//                   </div>

//                   {/* NAME */}
//                   <div className="col-md-6">
//                     <label className="form-label">Full Name</label>
//                     <input type="text" name="name" className="form-control"
//                       value={editData.name || ""} onChange={handleChange} />
//                   </div>

//                   {/* JOB TITLE */}
//                   <div className="col-md-6">
//                     <label className="form-label">Job Title</label>
//                     <input type="text" name="jobTitle" className="form-control"
//                       value={editData.jobTitle || ""} onChange={handleChange} />
//                   </div>

//                   {/* EMAIL */}
//                   <div className="col-md-6">
//                     <label className="form-label">Email</label>
//                     <input type="email" name="email" className="form-control"
//                       value={editData.email || ""} onChange={handleChange}  disabled/>
//                   </div>

//                   {/* PHONE */}
//                   <div className="col-md-6">
//                     <label className="form-label">Phone</label>
//                     <input type="text" name="phone" className="form-control"
//                       value={editData.phone || ""} onChange={handleChange} />
//                   </div>

//                   {/* GENDER */}
//                   <div className="col-md-6">
//                     <label className="form-label">Gender</label>
//                     <select name="gender" className="form-control"
//                       value={editData.gender || ""} onChange={handleChange}>
//                       <option>Male</option>
//                       <option>Female</option>
//                       <option>Other</option>
//                     </select>
//                   </div>

//                   {/* EXPERIENCE */}
//                   <div className="col-md-6">
//                     <label className="form-label">Experience</label>
//                     <input type="text" name="experience" className="form-control"
//                       value={editData.experience || ""} onChange={handleChange} />
//                   </div>

//                   {/* HOURLY RATE */}
//                   <div className="col-md-6">
//                     <label className="form-label">Hourly Rate (₹)</label>
//                     <input type="number" name="hourlyRate" className="form-control"
//                       value={editData.hourlyRate || ""} onChange={handleChange} />
//                   </div>

//                   {/* SKILL */}
//                   <div className="col-md-12">
//                     <label className="form-label">Skill</label>
//                     <input type="text" name="skill" className="form-control"
//                       value={editData.skill || ""} onChange={handleChange} />
//                   </div>

//                   {/* LOCATION NAME (manual) */}
//                   <div className="col-md-12">
//                     <label className="form-label">Location Name</label>
//                     <input type="text" className="form-control"
//                       value={editData.location?.name || ""} onChange={handleLocationNameChange} />
//                   </div>

//                   {/* LATITUDE */}
//                   <div className="col-md-6">
//                     <label className="form-label">Latitude</label>
//                     <input type="text" className="form-control"
//                       value={editData.location?.latitude || ""} onChange={handleLocationLatChange} />
//                   </div>

//                   {/* LONGITUDE */}
//                   <div className="col-md-6">
//                     <label className="form-label">Longitude</label>
//                     <input type="text" className="form-control"
//                       value={editData.location?.longitude || ""} onChange={handleLocationLonChange} />
//                   </div>

//                   {/* Use current location button fills only lat/lon */}
//                   <div className="col-12 text-end">
//                     <button type="button" className="btn btn-outline-primary btn-sm" onClick={getCurrentLocation}>
//                       📍 Use Current Location (fills lat & lon)
//                     </button>
//                   </div>

//                   {/* PERMANENT ADDRESS */}
//                   <div className="col-md-12">
//                     <label className="form-label">Permanent Address</label>
//                     <input type="text" name="permanentAddress" className="form-control"
//                       value={editData.permanentAddress || ""} onChange={handleChange} />
//                   </div>

//                 </div>
//               </div>

//               <div className="modal-footer">
//                 <button className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Cancel</button>
//                 <button className="btn btn-success" onClick={saveProfile}>Save Changes</button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }


// WorkerProfile.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WorkerProfile.css";
import api from "../../api";

export default function WorkerProfile() {
  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({});
  const [imagePreview, setImagePreview] = useState("");
  const [newImageFile, setNewImageFile] = useState(null);

  const wId = localStorage.getItem("worker_logId");

  useEffect(() => {
    fetchWorkerProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWorkerProfile = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/workers/home/${wId}`);
      setWorker(data);
      if (!data.location) data.location = { name: "", latitude: "", longitude: "" };
      localStorage.setItem("workerID", data._id);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch profile.");
      console.error("Fetch worker error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const openEditModal = (w) => {
    const location = w.location || { name: "", latitude: "", longitude: "" };
    setEditData({
      ...w,
      location: {
        name: location.name || "",
        latitude: location.latitude || "",
        longitude: location.longitude || "",
      },
    });
    setImagePreview(w.image ? `http://localhost:8000/uploads/${w.image}` : "");
    setNewImageFile(null);
    setShowEditModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setNewImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleLocationNameChange = (e) => {
    const name = e.target.value;
    setEditData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        name,
      },
    }));
  };

  const handleLocationLatChange = (e) => {
    const latitude = e.target.value;
    setEditData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        latitude,
      },
    }));
  };

  const handleLocationLonChange = (e) => {
    const longitude = e.target.value;
    setEditData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        longitude,
      },
    }));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      return alert("Geolocation is not supported by your browser.");
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setEditData((prev) => ({
          ...prev,
          location: {
            ...prev.location,
            latitude: String(latitude),
            longitude: String(longitude),
          },
        }));
        alert("Latitude and longitude filled from current location.");
      },
      (err) => {
        console.error("Geolocation error:", err);
        alert("Unable to get current location. Please allow location access.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const saveProfile = async () => {
    try {
      const formData = new FormData();
      const safeData = { ...editData };

      delete safeData.commonKey;
      delete safeData.__v;
      delete safeData.createdAt;
      delete safeData.updatedAt;

      Object.keys(safeData).forEach((key) => {
        if (key === "location") return;
        const value = safeData[key];
        if (value === undefined || value === null) return;
        if (typeof value === "object") {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });

      if (safeData.location) {
        formData.append("location", JSON.stringify(safeData.location));
      }

      if (newImageFile) {
        formData.append("image", newImageFile);
      }

      const response = await api.put(
        `/workers/${editData._id}/update`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.data.success) {
        const updated = response.data.data;
        if (typeof updated.location === "string") {
          try {
            updated.location = JSON.parse(updated.location);
          } catch { }
        }
        setWorker(updated);
        setShowEditModal(false);
        alert("Profile updated successfully!");
      } else {
        alert(response.data.message || "Update failed.");
      }
    } catch (err) {
      console.error("Save profile error:", err);
      alert("Update failed. See console for details.");
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="container mt-5">
      <div className="alert alert-danger text-center" role="alert">
        <i className="bi bi-exclamation-triangle-fill me-2"></i>
        {error}
      </div>
    </div>
  );

  if (!worker) return null;

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <nav aria-label="breadcrumb" className="bg-white rounded-3 shadow-sm p-3 d-flex justify-content-between align-items-center">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="/WorkerProfile" className="text-decoration-none">Home</a></li>
            </ol>
            <button className="btn btn-outline-danger btn-sm fw-bold" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-1"></i> Logout
            </button>
          </nav>
        </div>
      </div>

      <div className="row justify-content-center g-4">
        {/* Profile Card - Left Side */}
        <div className="col-xl-4 col-lg-5 col-md-6">
          <div className="card border-0 shadow-lg h-100">
            <div className="card-header bg-primary text-white py-4 text-center">
              <div className="position-relative d-inline-block">
                <img
                  src={worker.image ? `http://localhost:8000/uploads/${worker.image}` : "/default-avatar.png"}
                  alt="Worker"
                  className="rounded-circle border border-4 border-white shadow"
                  width="120"
                  height="120"
                />
                <span className={`position-absolute bottom-0 end-0 badge ${worker.commonKey?.verify ? "bg-success" : "bg-warning"} rounded-pill`}>
                  {worker.commonKey?.verify ? "✓ Verified" : "Pending"}
                </span>
              </div>
              <h4 className="mt-3 mb-1 fw-bold">{worker.name}</h4>
              <p className="mb-1 opacity-75">{worker.jobTitle}</p>
              <p className="mb-0 opacity-75">
                <i className="bi bi-geo-alt-fill me-1"></i>
                {worker.location?.name || worker.permanentAddress}
              </p>
            </div>

            <div className="card-body">
              <div className="d-grid gap-3">
                <div className="d-flex align-items-center p-3 bg-light rounded-3">
                  <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                    <i className="bi bi-telephone-fill text-primary fs-5"></i>
                  </div>
                  <div>
                    <small className="text-muted">Contact</small>
                    <div className="fw-semibold">{worker.phone}</div>
                  </div>
                </div>

                <div className="d-flex align-items-center p-3 bg-light rounded-3">
                  <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                    <i className="bi bi-person-badge-fill text-success fs-5"></i>
                  </div>
                  <div>
                    <small className="text-muted">Aadhaar Number</small>
                    <div className="fw-semibold">{worker.aadhaarNumber}</div>
                  </div>
                </div>

                {/* <div className="d-flex align-items-center p-3 bg-light rounded-3">
                  <div className="bg-info bg-opacity-10 p-2 rounded me-3">
                    <i className="bi bi-hash text-info fs-5"></i>
                  </div>
                  <div className="flex-grow-1">
                    <small className="text-muted">Blockchain Hash</small>
                    <div className="fw-semibold small text-truncate">{worker.blockchainHash}</div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* Details & Quick Actions - Right Side */}
        <div className="col-xl-8 col-lg-7 col-md-6">
          {/* Profile Details Card */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white py-3">
              <h5 className="card-title mb-0 fw-semibold">
                <i className="bi bi-person-lines-fill text-primary me-2"></i>
                Profile Details
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Full Name</label>
                  <div className="fw-semibold fs-6">{worker.name}</div>
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Skills</label>
                  <div className="fw-semibold fs-6">{worker.skill}</div>
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Location</label>
                  <div className="fw-semibold fs-6">
                    <i className="bi bi-geo-alt text-primary me-1"></i>
                    {worker.location?.name || worker.permanentAddress}
                  </div>
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Experience</label>
                  <div className="fw-semibold fs-6">{worker.experience}</div>
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Hourly Rate</label>
                  <div className="fw-semibold fs-6 text-success">₹{worker.hourlyRate}</div>
                </div>
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Gender</label>
                  <div className="fw-semibold fs-6">{worker.gender}</div>
                </div>
                {/* <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Rating</label>
                  <div className="fw-semibold fs-6">{worker.avgRating} / 5</div>
                </div> */}
                {/* Add this to your WorkerProfile component in the details section */}
                <div className="col-sm-6">
                  <label className="form-label text-muted small mb-1">Rating</label>
                  <div className="fw-semibold fs-6">
                    {worker.avgRating ? (
                      <div className="d-flex align-items-center">
                        <span className="text-warning me-1">
                          {"⭐".repeat(Math.round(worker.avgRating))}
                        </span>
                        <span className="text-muted small">
                          {worker.avgRating.toFixed(1)}/5
                        </span>
                      </div>
                    ) : (
                      <span className="text-muted">No ratings yet</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-top">
                <button
                  className="btn btn-primary px-4 rounded-pill fw-semibold"
                  onClick={() => openEditModal(worker)}
                >
                  <i className="bi bi-pencil-square me-2"></i>
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="row g-3">
            {[
              { title: "Work History", link: "/WorkerHistory", color: "primary", icon: "bi-clock-history" },
              { title: "Payment History", link: "/WorkerPayment", color: "success", icon: "bi-currency-rupee" },
              { title: "Feedback", link: "/Workerfeedback", color: "info", icon: "bi-chat-left-text" },
              { title: "All Details", link: "/Workerdetails", color: "warning", icon: "bi-file-text" },
              { title: "Request Inbox", link: "/RequestInbox", color: "primary", icon: "bi-inbox" },
              { title: "Complaints", link: "/complaints", color: "danger", icon: "bi-files" },
            ].map((item, index) => (
              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6" key={index}>
                <div className="card border-0 shadow-sm h-100 hover-shadow transition-all">
                  <div className="card-body text-center p-4">
                    <div className={`bg-${item.color} bg-opacity-10 rounded-circle p-3 d-inline-flex mb-3`}>
                      <i className={`${item.icon} text-${item.color} fs-4`}></i>
                    </div>
                    <h6 className="card-title fw-semibold mb-3">{item.title}</h6>
                    <a href={item.link} className={`btn btn-${item.color} btn-sm rounded-pill px-3`}>
                      View <i className="bi bi-arrow-right ms-1"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && editData && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-semibold">
                  <i className="bi bi-pencil-square me-2"></i>
                  Edit Worker Profile
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="row g-4">
                  {/* Image Upload Section */}
                  <div className="col-12 text-center">
                    <div className="position-relative d-inline-block">
                      <img
                        src={imagePreview || "/default-avatar.png"}
                        alt="Preview"
                        className="rounded-circle border border-4 border-light shadow"
                        width="140"
                        height="140"
                        style={{ objectFit: "cover" }}
                      />
                      <label className="btn btn-primary btn-sm rounded-pill position-absolute bottom-0 end-0 shadow-sm">
                        <i className="bi bi-camera-fill me-1"></i>
                        Change
                        <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                      </label>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control rounded-3"
                      value={editData.name || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Job Title *</label>
                    <input
                      type="text"
                      name="jobTitle"
                      className="form-control rounded-3"
                      value={editData.jobTitle || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control rounded-3"
                      value={editData.email || ""}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone *</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-control rounded-3"
                      value={editData.phone || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Gender</label>
                    <select
                      name="gender"
                      className="form-select rounded-3"
                      value={editData.gender || ""}
                      onChange={handleChange}
                    >
                      <option value="">Select Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Experience</label>
                    <input
                      type="text"
                      name="experience"
                      className="form-control rounded-3"
                      value={editData.experience || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Hourly Rate (₹) *</label>
                    <input
                      type="number"
                      name="hourlyRate"
                      className="form-control rounded-3"
                      value={editData.hourlyRate || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Skills *</label>
                    <input
                      type="text"
                      name="skill"
                      className="form-control rounded-3"
                      value={editData.skill || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Location Name</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={editData.location?.name || ""}
                      onChange={handleLocationNameChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Latitude</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={editData.location?.latitude || ""}
                      onChange={handleLocationLatChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Longitude</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={editData.location?.longitude || ""}
                      onChange={handleLocationLonChange}
                    />
                  </div>

                  <div className="col-12">
                    <button
                      type="button"
                      className="btn btn-outline-primary rounded-pill btn-sm"
                      onClick={getCurrentLocation}
                    >
                      <i className="bi bi-geo-alt-fill me-1"></i>
                      Use Current Location (fills lat & lon)
                    </button>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Permanent Address</label>
                    <input
                      type="text"
                      name="permanentAddress"
                      className="form-control rounded-3"
                      value={editData.permanentAddress || ""}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer border-top-0 bg-light">
                <button
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary rounded-pill px-4"
                  onClick={saveProfile}
                >
                  <i className="bi bi-check-circle me-1"></i>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}