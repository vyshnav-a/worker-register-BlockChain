// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../api";
// import "bootstrap/dist/css/bootstrap.min.css";

// function UserProfile() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState("");
//   const [isEditing, setIsEditing] = useState(false);
//   const [editFormData, setEditFormData] = useState({});
//   const [saving, setSaving] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchUserData();
//   }, []);

//   const fetchUserData = async () => {
//     try {
//       setLoading(true);
//       const userLogId = localStorage.getItem("userLogId");
      
//       if (!userLogId) {
//         setMessage("❌ User not logged in. Please login again.");
//         setLoading(false);
//         navigate("/login");
//         return;
//       }

//       const response = await api.get(`/user/bylogiId/${userLogId}`);
//       console.log(response);
      
      
//       if (response.status === 200) {
//         setUser(response.data);
//         setEditFormData(response.data);
//       } else {
//         setMessage("❌ Failed to fetch user data.");
//       }
//     } catch (error) {
//       console.error("Error fetching user data:", error);
//       setMessage("❌ Error loading user data. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setEditFormData({
//       ...editFormData,
//       [name]: value
//     });
//   };

//   const handleSaveProfile = async () => {
//     console.log(editFormData);
    
//     try {
//       setSaving(true);
      
//       // Basic validation
//       if (!editFormData.firstName?.trim() || !editFormData.lastName?.trim()) {
//         setMessage("❌ First name and last name are required.");
//         return;
//       }

//       if (!editFormData.email?.trim()) {
//         setMessage("❌ Email is required.");
//         return;
//       }

//       const response = await api.put(`/user/${user._id}`, editFormData);
      
//       if (response.status === 200) {
//         setUser(response.data);
//         setIsEditing(false);
//         setMessage("✅ Profile updated successfully!");
        
//         // Clear success message after 3 seconds
//         setTimeout(() => setMessage(""), 3000);
//       } else {
//         setMessage("❌ Failed to update profile.");
//       }
//     } catch (error) {
//       console.error("Error updating profile:", error);
//       setMessage("❌ Error updating profile. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleCancelEdit = () => {
//     setEditFormData(user);
//     setIsEditing(false);
//     setMessage("");
//   };

//   const handleBackToHome = () => {
//     navigate("/userhome");
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "Not available";
//     return new Date(dateString).toLocaleDateString('en-IN', {
//       day: 'numeric',
//       month: 'long',
//       year: 'numeric'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center min-vh-100">
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   const getCurrentLocation = () => {
//   if (!navigator.geolocation) {
//     return alert("Geolocation is not supported by your browser.");
//   }

//   navigator.geolocation.getCurrentPosition(
//     (position) => {
//       const { latitude, longitude } = position.coords;

//       setEditFormData((prev) => ({
//         ...prev,
//         latitude: latitude.toString(),
//         longitude: longitude.toString()
//       }));

//       alert("📍 Location updated!");
//     },
//     (err) => {
//       console.error(err);
//       alert("Unable to fetch location. Please allow location permission.");
//     },
//     { enableHighAccuracy: true, timeout: 10000 }
//   );
// };


//   return (
//     <div className="bg-light min-vh-100">
//       {/* HEADER */}
//       <header className="bg-white shadow-sm py-3 border-bottom border-success border-top border-warning border-5">
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <div className="d-flex align-items-center">
//                 <img
//                   src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png"
//                   alt="National Emblem of India"
//                   style={{ height: "60px" }}
//                   className="me-3"
//                 />
//                 <div>
//                   <h1 className="fs-4 fw-bold text-primary mb-0">Government of Kerala</h1>
//                   <h2 className="fs-6 text-secondary">കേരള സർക്കാർ</h2>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 text-end">
//               <button 
//                 className="btn btn-outline-primary"
//                 onClick={handleBackToHome}
//               >
//                 <i className="bi bi-arrow-left me-2"></i>
//                 Back to Home
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="container my-4">
//         <div className="row justify-content-center">
//           <div className="col-md-8 col-lg-6">
//             {/* Page Header */}
//             <div className="text-center mb-4">
//               <h2 className="fw-bold text-primary">User Profile</h2>
//               <p className="text-muted">Manage your personal information</p>
//             </div>

//             {/* Message Alert */}
//             {message && (
//               <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'} mb-4`}>
//                 {message}
//               </div>
//             )}

//             {/* Profile Card */}
//             <div className="card shadow-sm border-0">
//               <div className="card-body p-4">
//                 {/* Profile Header */}
//                 <div className="text-center mb-4">
//                   <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
//                     style={{ width: '80px', height: '80px' }}>
//                     <span className="text-white fw-bold fs-4">
//                       {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
//                     </span>
//                   </div>
//                   {!isEditing && (
//                     <>
//                       <h4 className="mb-1">{user.firstName} {user.middleName} {user.lastName}</h4>
//                       <p className="text-muted mb-3">{user.email}</p>
//                     </>
//                   )}
                  
//                   {/* Edit Button */}
//                   {!isEditing && (
//                     <button 
//                       className="btn btn-primary"
//                       onClick={() => setIsEditing(true)}
//                     >
//                       <i className="bi bi-pencil me-2"></i>
//                       Edit Profile
//                     </button>
//                   )}
//                 </div>

//                 {isEditing ? (
//                   // EDIT FORM
//                   <div>
//                     <div className="row">
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold">First Name *</label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           name="firstName"
//                           value={editFormData.firstName || ""}
//                           onChange={handleInputChange}
//                           required
//                         />
//                       </div>
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold">Last Name *</label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           name="lastName"
//                           value={editFormData.lastName || ""}
//                           onChange={handleInputChange}
//                           required
//                         />
//                       </div>
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label fw-semibold">Middle Name</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="middleName"
//                         value={editFormData.middleName || ""}
//                         onChange={handleInputChange}
//                       />
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label fw-semibold">Email Address *</label>
//                       <input
//                         type="email"
//                         className="form-control"
//                         name="email"
//                         value={editFormData.email || ""}
//                         onChange={handleInputChange}
//                         required
//                         disabled
//                       />
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label fw-semibold">Address</label>
//                       <textarea
//                         className="form-control"
//                         name="address"
//                         rows="3"
//                         value={editFormData.address || ""}
//                         onChange={handleInputChange}
//                       />
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label fw-semibold">Pincode</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="pincode"
//                         value={editFormData.pincode || ""}
//                         onChange={handleInputChange}
//                         maxLength="6"
//                       />
//                     </div>

//                     <div className="row">
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold">State</label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           name="state"
//                           value={editFormData.state || ""}
//                           onChange={handleInputChange}
//                         />
//                       </div>
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold">District</label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           name="district"
//                           value={editFormData.district || ""}
//                           onChange={handleInputChange}
//                         />
//                       </div>

//                     {/* <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold">latitude</label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           name="latitude"
//                           value={editFormData.latitude || ""}
//                           onChange={handleInputChange}
//                         />
//                       </div>
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold">longitude</label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           name="longitude"
//                           value={editFormData.longitude || ""}
//                           onChange={handleInputChange}
//                         />
//                       </div> */}

//                       <div className="row">
//   <div className="col-md-6 mb-3">
//     <label className="form-label fw-semibold">Latitude</label>
//     <input
//       type="text"
//       className="form-control"
//       name="latitude"
//       value={editFormData.latitude || ""}
//       onChange={handleInputChange}
//     />
//   </div>

//   <div className="col-md-6 mb-3">
//     <label className="form-label fw-semibold">Longitude</label>
//     <input
//       type="text"
//       className="form-control"
//       name="longitude"
//       value={editFormData.longitude || ""}
//       onChange={handleInputChange}
//     />
//   </div>

//   {/* USE CURRENT LOCATION BUTTON */}
//   <div className="col-12 text-end">
//     <button
//       type="button"
//       className="btn btn-outline-primary btn-sm"
//       onClick={getCurrentLocation}
//     >
//       📍 Use Current Location
//     </button>
//   </div>
// </div>


//                     </div>


                    

//                     {/* Action Buttons */}
//                     <div className="d-flex gap-2 justify-content-end mt-4">
//                       <button 
//                         type="button" 
//                         className="btn btn-secondary" 
//                         onClick={handleCancelEdit}
//                         disabled={saving}
//                       >
//                         Cancel
//                       </button>
//                       <button 
//                         type="button" 
//                         className="btn btn-primary"
//                         onClick={handleSaveProfile}
//                         disabled={saving}
//                       >
//                         {saving ? (
//                           <>
//                             <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                             Saving...
//                           </>
//                         ) : (
//                           <>
//                             <i className="bi bi-check me-2"></i>
//                             Save Changes
//                           </>
//                         )}
//                       </button>
//                     </div>
//                   </div>
//                 ) : (
//                   // VIEW MODE
//                   <div>
//                     <div className="row">
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold text-muted">First Name</label>
//                         <p className="form-control-plaintext border-bottom pb-2">{user.firstName || "Not provided"}</p>
//                       </div>
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold text-muted">Last Name</label>
//                         <p className="form-control-plaintext border-bottom pb-2">{user.lastName || "Not provided"}</p>
//                       </div>
//                     </div>

//                     {user.middleName && (
//                       <div className="mb-3">
//                         <label className="form-label fw-semibold text-muted">Middle Name</label>
//                         <p className="form-control-plaintext border-bottom pb-2">{user.middleName}</p>
//                       </div>
//                     )}

//                     <div className="mb-3">
//                       <label className="form-label fw-semibold text-muted">Email Address</label>
//                       <p className="form-control-plaintext border-bottom pb-2">{user.email}</p>
//                     </div>

//                     <div className="mb-3">
//                       <label className="form-label fw-semibold text-muted">Address</label>
//                       <p className="form-control-plaintext border-bottom pb-2">{user.address || "Not provided"}</p>
//                     </div>

//                     {user.pincode && (
//                       <div className="mb-3">
//                         <label className="form-label fw-semibold text-muted">Pincode</label>
//                         <p className="form-control-plaintext border-bottom pb-2">{user.pincode}</p>
//                       </div>
//                     )}

//                     {(user.state || user.district) && (
//                       <div className="row">
//                         {user.state && (
//                           <div className="col-md-6 mb-3">
//                             <label className="form-label fw-semibold text-muted">State</label>
//                             <p className="form-control-plaintext border-bottom pb-2">{user.state}</p>
//                           </div>
//                         )}
//                         {user.district && (
//                           <div className="col-md-6 mb-3">
//                             <label className="form-label fw-semibold text-muted">District</label>
//                             <p className="form-control-plaintext border-bottom pb-2">{user.district}</p>
//                           </div>
//                         )}
//                       </div>
//                     )}

//                     <div className="row">
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold text-muted">Latitude</label>
//                         <p className="form-control-plaintext border-bottom pb-2">{user.latitude}</p>
//                       </div>
//                       <div className="col-md-6 mb-3">
//                         <label className="form-label fw-semibold text-muted">Longitude</label>
//                         <p className="form-control-plaintext border-bottom pb-2">{user.longitude}</p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* FOOTER */}
//       <footer className="bg-dark text-white text-center py-3 mt-5">
//         <div className="container">
//           <p className="mb-0">
//             &copy; {new Date().getFullYear()} Kerala Government Services Portal
//           </p>
//         </div>
//       </footer>

//       {/* Bootstrap Icons */}
//       <link 
//         rel="stylesheet" 
//         href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" 
//       />
//     </div>
//   );
// }

// export default UserProfile;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./UserProfile.css";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const userLogId = localStorage.getItem("userLogId");
      
      if (!userLogId) {
        setMessage("❌ User not logged in. Please login again.");
        setLoading(false);
        navigate("/login");
        return;
      }

      const response = await api.get(`/user/bylogiId/${userLogId}`);
      console.log(response);
      
      if (response.status === 200) {
        setUser(response.data);
        setEditFormData(response.data);
      } else {
        setMessage("❌ Failed to fetch user data.");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setMessage("❌ Error loading user data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value
    });
  };

  const handleSaveProfile = async () => {
    console.log(editFormData);
    
    try {
      setSaving(true);
      
      // Basic validation
      if (!editFormData.firstName?.trim() || !editFormData.lastName?.trim()) {
        setMessage("❌ First name and last name are required.");
        return;
      }

      if (!editFormData.email?.trim()) {
        setMessage("❌ Email is required.");
        return;
      }

      const response = await api.put(`/user/${user._id}`, editFormData);
      
      if (response.status === 200) {
        setUser(response.data);
        setIsEditing(false);
        setMessage("✅ Profile updated successfully!");
        
        // Clear success message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("❌ Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage("❌ Error updating profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditFormData(user);
    setIsEditing(false);
    setMessage("");
  };

  const handleBackToHome = () => {
    navigate("/userhome");
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      return alert("Geolocation is not supported by your browser.");
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setEditFormData((prev) => ({
          ...prev,
          latitude: latitude.toString(),
          longitude: longitude.toString()
        }));

        alert("📍 Location updated!");
      },
      (err) => {
        console.error(err);
        alert("Unable to fetch location. Please allow location permission.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  if (loading) {
    return (
      <div className="user-profile-container">
        <div className="d-flex justify-content-center align-items-center min-vh-100">
          <div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="user-profile-container bg-light min-vh-100">
      {/* HEADER */}
      <header className="user-profile-header bg-white shadow-sm py-3">
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="d-flex align-items-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png"
                  alt="National Emblem of India"
                  className="header-logo me-3"
                />
                <div>
                  <h1 className="header-title mb-0">Government of Kerala</h1>
                  <p className="header-subtitle mb-0">കേരള സർക്കാർ</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 text-md-end">
              <button 
                className="btn btn-outline-primary rounded-pill px-4"
                onClick={handleBackToHome}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="user-profile-main py-5">
        <div className="container-fluid px-4">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              {/* Page Header */}
              <div className="text-center mb-5">
                <div className="header-card card border-0 shadow-sm bg-primary text-white mb-4">
                  <div className="card-body py-5">
                    <h1 className="display-6 fw-bold mb-3">
                      <i className="bi bi-person-circle me-3"></i>
                      User Profile
                    </h1>
                    <p className="mb-0 opacity-90 fs-5">
                      Manage your personal information and preferences
                    </p>
                  </div>
                </div>
              </div>

              {/* Message Alert */}
              {message && (
                <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'} alert-modern mb-4`}>
                  <div className="d-flex align-items-center">
                    <i className={`bi ${message.includes('✅') ? 'bi-check-circle' : 'bi-exclamation-triangle'} me-3 fs-5`}></i>
                    <div className="flex-grow-1">{message}</div>
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setMessage("")}
                    ></button>
                  </div>
                </div>
              )}

              {/* Profile Card */}
              <div className="card profile-card border-0 shadow-lg">
                <div className="card-body p-0">
                  {/* Profile Header */}
                  <div className="profile-header  text-white text-center py-5">
                    <div className="avatar-container mb-3">
                      <div className="user-avatar">
                        {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
                      </div>
                    </div>
                    {!isEditing && (
                      <>
                        <h2 className="mb-2 fw-bold">{user.firstName} {user.middleName} {user.lastName}</h2>
                        <p className="mb-0 opacity-90">
                          <i className="bi bi-envelope me-2"></i>
                          {user.email}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="profile-content p-4 p-lg-5">
                    {!isEditing && (
                      <div className="text-center mb-4">
                        <button 
                          className="btn btn-primary btn-lg rounded-pill px-4"
                          onClick={() => setIsEditing(true)}
                        >
                          <i className="bi bi-pencil-square me-2"></i>
                          Edit Profile
                        </button>
                      </div>
                    )}

                    {isEditing ? (
                      // EDIT FORM
                      <div className="edit-form">
                        <h4 className="form-title mb-4">
                          <i className="bi bi-pencil-square me-2 text-primary"></i>
                          Edit Personal Information
                        </h4>
                        
                        <div className="row g-4">
                          {/* Personal Information */}
                          <div className="col-12">
                            <div className="section-header">
                              <h5 className="section-title">
                                <i className="bi bi-person me-2"></i>
                                Personal Details
                              </h5>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-person me-1 text-primary"></i>
                              First Name *
                            </label>
                            <input
                              type="text"
                              className="form-control form-control-lg"
                              name="firstName"
                              value={editFormData.firstName || ""}
                              onChange={handleInputChange}
                              required
                            />
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-person me-1 text-primary"></i>
                              Last Name *
                            </label>
                            <input
                              type="text"
                              className="form-control form-control-lg"
                              name="lastName"
                              value={editFormData.lastName || ""}
                              onChange={handleInputChange}
                              required
                            />
                          </div>

                          <div className="col-12">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-person me-1 text-primary"></i>
                              Middle Name
                            </label>
                            <input
                              type="text"
                              className="form-control form-control-lg"
                              name="middleName"
                              value={editFormData.middleName || ""}
                              onChange={handleInputChange}
                            />
                          </div>

                          {/* Contact Information */}
                          <div className="col-12">
                            <div className="section-header mt-4">
                              <h5 className="section-title">
                                <i className="bi bi-envelope me-2"></i>
                                Contact Information
                              </h5>
                            </div>
                          </div>

                          <div className="col-12">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-envelope me-1 text-primary"></i>
                              Email Address *
                            </label>
                            <input
                              type="email"
                              className="form-control form-control-lg"
                              name="email"
                              value={editFormData.email || ""}
                              onChange={handleInputChange}
                              required
                              disabled
                            />
                            <small className="text-muted mt-1">Email cannot be changed</small>
                          </div>

                          {/* Address Information */}
                          <div className="col-12">
                            <div className="section-header mt-4">
                              <h5 className="section-title">
                                <i className="bi bi-geo-alt me-2"></i>
                                Address Information
                              </h5>
                            </div>
                          </div>

                          <div className="col-12">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-house me-1 text-primary"></i>
                              Complete Address
                            </label>
                            <textarea
                              className="form-control"
                              name="address"
                              rows="3"
                              placeholder="Enter your complete address..."
                              value={editFormData.address || ""}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-signpost me-1 text-primary"></i>
                              Pincode
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="pincode"
                              placeholder="Enter 6-digit pincode"
                              value={editFormData.pincode || ""}
                              onChange={handleInputChange}
                              maxLength="6"
                            />
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-building me-1 text-primary"></i>
                              District
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="district"
                              value={editFormData.district || ""}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="col-12">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-map me-1 text-primary"></i>
                              State
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="state"
                              value={editFormData.state || ""}
                              onChange={handleInputChange}
                            />
                          </div>

                          {/* Location Coordinates */}
                          <div className="col-12">
                            <div className="section-header mt-4">
                              <h5 className="section-title">
                                <i className="bi bi-geo me-2"></i>
                                Location Coordinates
                              </h5>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-geo-alt me-1 text-primary"></i>
                              Latitude
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="latitude"
                              value={editFormData.latitude || ""}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              <i className="bi bi-geo-alt me-1 text-primary"></i>
                              Longitude
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="longitude"
                              value={editFormData.longitude || ""}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="col-12">
                            <div className="text-end">
                              <button
                                type="button"
                                className="btn btn-outline-primary rounded-pill"
                                onClick={getCurrentLocation}
                              >
                                <i className="bi bi-geo-alt-fill me-2"></i>
                                Use Current Location
                              </button>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="col-12">
                            <div className="border-top pt-4 mt-4">
                              <div className="d-flex gap-3 justify-content-end">
                                <button 
                                  type="button" 
                                  className="btn btn-outline-secondary rounded-pill px-4" 
                                  onClick={handleCancelEdit}
                                  disabled={saving}
                                >
                                  <i className="bi bi-x-circle me-2"></i>
                                  Cancel
                                </button>
                                <button 
                                  type="button" 
                                  className="btn btn-primary rounded-pill px-4"
                                  onClick={handleSaveProfile}
                                  disabled={saving}
                                >
                                  {saving ? (
                                    <>
                                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                      Saving...
                                    </>
                                  ) : (
                                    <>
                                      <i className="bi bi-check-circle me-2"></i>
                                      Save Changes
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // VIEW MODE
                      <div className="view-mode">
                        <div className="row g-4">
                          {/* Personal Information Card */}
                          <div className="col-lg-6">
                            <div className="info-card card border-0 shadow-sm h-100">
                              <div className="card-header bg-primary text-white">
                                <h5 className="card-title mb-0">
                                  <i className="bi bi-person-badge me-2"></i>
                                  Personal Information
                                </h5>
                              </div>
                              <div className="card-body">
                                <div className="info-item">
                                  <label className="info-label">Full Name</label>
                                  <p className="info-value">{user.firstName} {user.middleName} {user.lastName}</p>
                                </div>
                                <div className="info-item">
                                  <label className="info-label">Email Address</label>
                                  <p className="info-value">
                                    <i className="bi bi-envelope me-2 text-muted"></i>
                                    {user.email}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Address Information Card */}
                          <div className="col-lg-6">
                            <div className="info-card card border-0 shadow-sm h-100">
                              <div className="card-header bg-success text-white">
                                <h5 className="card-title mb-0">
                                  <i className="bi bi-geo-alt me-2"></i>
                                  Address Information
                                </h5>
                              </div>
                              <div className="card-body">
                                <div className="info-item">
                                  <label className="info-label">Address</label>
                                  <p className="info-value">{user.address || "Not provided"}</p>
                                </div>
                                {(user.pincode || user.district || user.state) && (
                                  <div className="row g-2">
                                    {user.pincode && (
                                      <div className="col-6">
                                        <label className="info-label">Pincode</label>
                                        <p className="info-value">{user.pincode}</p>
                                      </div>
                                    )}
                                    {user.district && (
                                      <div className="col-6">
                                        <label className="info-label">District</label>
                                        <p className="info-value">{user.district}</p>
                                      </div>
                                    )}
                                    {user.state && (
                                      <div className="col-12">
                                        <label className="info-label">State</label>
                                        <p className="info-value">{user.state}</p>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Location Information Card */}
                          <div className="col-12">
                            <div className="info-card card border-0 shadow-sm">
                              <div className="card-header bg-info text-white">
                                <h5 className="card-title mb-0">
                                  <i className="bi bi-pin-map me-2"></i>
                                  Location Coordinates
                                </h5>
                              </div>
                              <div className="card-body">
                                <div className="row g-4">
                                  <div className="col-md-6">
                                    <div className="info-item">
                                      <label className="info-label">Latitude</label>
                                      <p className="info-value">
                                        <i className="bi bi-geo-alt me-2 text-muted"></i>
                                        {user.latitude || "Not set"}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="col-md-6">
                                    <div className="info-item">
                                      <label className="info-label">Longitude</label>
                                      <p className="info-value">
                                        <i className="bi bi-geo-alt me-2 text-muted"></i>
                                        {user.longitude || "Not set"}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                {user.latitude && user.longitude && (
                                  <div className="text-center mt-3">
                                    <button
                                      type="button"
                                      className="btn btn-outline-primary btn-sm rounded-pill"
                                      onClick={getCurrentLocation}
                                    >
                                      <i className="bi bi-arrow-clockwise me-2"></i>
                                      Update Location
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="user-profile-footer bg-dark text-white py-4 mt-5">
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0">
                &copy; {new Date().getFullYear()} Kerala Government Services Portal
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <small className="opacity-75">
                Empowering citizens through digital services
              </small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default UserProfile;