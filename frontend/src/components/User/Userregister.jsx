// import React, { useState } from "react";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";

// function UserRegistration() {
//   const [firstName, setFirstName] = useState("");
//   const [middleName, setMiddleName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [address, setAddress] = useState("");
//   const [pincode, setPincode] = useState("");
//   const [state, setState] = useState("");
//   const [district, setDistrict] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [passwordError, setPasswordError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!firstName.trim() || !lastName.trim()) {
//       setError("❌ First Name and Last Name are required!");
//       return;
//     }
//     if (password.length < 6) {
//       setError("❌ Password must be at least 6 characters long!");
//       return;
//     }
//     if (password !== confirmPassword) {
//       setError("❌ Passwords do not match!");
//       return;
//     }
//     if (pincode.length !== 6) {
//       setError("❌ Pincode must be 6 digits!");
//       return;
//     }

//     setError("");
//     alert("✅ User Registration Successful!");
//   };

//   const handlePasswordChange = (e) => {
//     const value = e.target.value;
//     setPassword(value);
//     if (value.length > 0 && value.length < 6) {
//       setPasswordError("Password must be at least 6 characters.");
//     } else {
//       setPasswordError("");
//     }
//   };

//   const handlePincodeChange = async (e) => {
//     const value = e.target.value.replace(/\D/g, "");
//     if (value.length <= 6) setPincode(value);
//     if (value.length === 6) {
//       try {
//         const response = await axios.get(
//           `https://api.postalpincode.in/pincode/${value}`
//         );
//         const data = response.data[0];
//         if (data.Status === "Success") {
//           setState(data.PostOffice[0].State);
//           setDistrict(data.PostOffice[0].District);
//         } else {
//           setState("");
//           setDistrict("");
//         }
//       } catch (err) {
//         console.error("Error fetching PIN code data:", err);
//         setState("");
//         setDistrict("");
//       }
//     } else {
//       setState("");
//       setDistrict("");
//     }
//   };

//   return (
//     <div className="bg-light">
//       {/* HEADER */}
//       <header className="bg-white shadow-sm py-3 border-bottom border-success border-top border-warning border-5">
//         <div className="container d-flex align-items-center">
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png"
//             alt="National Emblem of India"
//             style={{ height: "70px" }}
//             className="me-3"
//           />
//           <div>
//             <h1 className="fs-4 fw-bold text-primary mb-0">
//               Government of Kerala
//             </h1>
//             <h2 className="fs-6 text-secondary">കേരള സർക്കാർ</h2>
//           </div>
//         </div>
//       </header>

//       {/* MAIN FORM */}
//       <main className="container my-5">
//         <div className="card shadow-lg border-0 rounded-3">
//           <div className="card-body p-4 p-md-5">
//             <h2 className="card-title text-center text-dark mb-2 fw-bold">
//               User Registration
//             </h2>

//             <form onSubmit={handleSubmit}>
//               {error && <div className="alert alert-danger">{error}</div>}

//               {/* First, Middle, Last Name */}
//               <div className="row">
//                 <div className="col-md-4 mb-3">
//                   <label className="form-label fw-semibold">First Name</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={firstName}
//                     onChange={(e) => setFirstName(e.target.value)}
//                     required
//                   />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="form-label fw-semibold">Middle Name (Optional)</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={middleName}
//                     onChange={(e) => setMiddleName(e.target.value)}
//                     placeholder="Optional"
//                   />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="form-label fw-semibold">Last Name</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={lastName}
//                     onChange={(e) => setLastName(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Username */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Username</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Email */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Email</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Password + Confirm Password */}
//               <div className="row">
//                 <div className="col-md-6 mb-3">
//                   <label className="form-label fw-semibold">Password</label>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     className={`form-control ${passwordError ? "is-invalid" : ""}`}
//                     value={password}
//                     onChange={handlePasswordChange}
//                     required
//                     minLength={6}
//                   />
//                   {passwordError && (
//                     <div className="invalid-feedback">{passwordError}</div>
//                   )}
//                 </div>
//                 <div className="col-md-6 mb-3">
//                   <label className="form-label fw-semibold">Confirm Password</label>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     className="form-control"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     required
//                     minLength={6}
//                   />
//                 </div>
//               </div>

//               {/* Show Password */}
//               <div className="form-check mb-3">
//                 <input
//                   type="checkbox"
//                   className="form-check-input"
//                   id="showPass"
//                   checked={showPassword}
//                   onChange={() => setShowPassword(!showPassword)}
//                 />
//                 <label className="form-check-label" htmlFor="showPass">
//                   Show Passwords
//                 </label>
//               </div>

//               {/* Address */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Address</label>
//                 <textarea
//                   className="form-control"
//                   value={address}
//                   onChange={(e) => setAddress(e.target.value)}
//                   rows="3"
//                   required
//                 />
//               </div>

//               {/* Pin, State, District */}
//               <div className="row">
//                 <div className="col-md-4 mb-3">
//                   <label className="form-label fw-semibold">Pincode</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={pincode}
//                     onChange={handlePincodeChange}
//                     required
//                   />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="form-label fw-semibold">State</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={state}
//                     readOnly
//                     placeholder="Auto-filled"
//                   />
//                 </div>
//                 <div className="col-md-4 mb-3">
//                   <label className="form-label fw-semibold">District</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={district}
//                     readOnly
//                     placeholder="Auto-filled"
//                   />
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 btn-lg fw-bold py-2"
//               >
//                 Register
//               </button>
//             </form>
//           </div>
//         </div>
//       </main>

//       {/* FOOTER */}
//       <footer className="bg-dark text-white text-center py-3">
//         <div className="container">
//           <p className="mb-0">
//             &copy; {new Date().getFullYear()} User Registration Portal
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default UserRegistration;
import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "../../api";

function UserRegistration() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [geocodingLoading, setGeocodingLoading] = useState(false);

  // ✅ Auto-fetch State & District from PIN
  const handlePincodeChange = async (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 6) setPincode(value);

    if (value.length === 6) {
      try {
        const response = await axios.get(`https://api.postalpincode.in/pincode/${value}`);
        const data = response.data[0];
        if (data.Status === "Success") {
          setState(data.PostOffice[0].State);
          setDistrict(data.PostOffice[0].District);
          setCity(data.PostOffice[0].Block || data.PostOffice[0].District);
        } else {
          setState("");
          setDistrict("");
          setCity("");
        }
      } catch (err) {
        console.error("Error fetching PIN code data:", err);
        setState("");
        setDistrict("");
        setCity("");
      }
    } else {
      setState("");
      setDistrict("");
      setCity("");
    }
  };

  // ✅ Get coordinates from address using Nominatim (Manual Trigger)
  const getCoordinatesFromAddress = async () => {
    if (!state && !district && !city) {
      setLocationError("Please enter state, district, or city first.");
      return;
    }

    setGeocodingLoading(true);
    setLocationError("");

    try {
      // Build query from available address components
      const queryParts = [];
      if (city) queryParts.push(city);
      if (district) queryParts.push(district);
      if (state) queryParts.push(state);
      if (pincode) queryParts.push(pincode);
      
      const query = queryParts.join(", ");
      
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/search`,
        {
          params: {
            q: query,
            format: 'json',
            limit: 1,
            countrycodes: 'in',
            addressdetails: 1
          },
          headers: {
            'User-Agent': 'KeralaGovernmentApp/1.0',
            'Accept-Language': 'en'
          },
          timeout: 10000
        }
      );

      if (response.data && response.data.length > 0) {
        const { lat, lon } = response.data[0];
        setLatitude(parseFloat(lat).toFixed(6));
        setLongitude(parseFloat(lon).toFixed(6));
        setLocationError("");
      } else {
        setLocationError("Location not found. Please try GPS or manual entry.");
      }
    } catch (error) {
      console.error("Geocoding error:", error);
      if (error.response?.status === 403) {
        setLocationError("Geocoding service temporarily unavailable. Please use GPS or manual entry.");
      } else if (error.code === 'ERR_NETWORK') {
        setLocationError("Network error. Please check your connection and try again.");
      } else {
        setLocationError("Failed to fetch coordinates. Please try GPS or manual entry.");
      }
    } finally {
      setGeocodingLoading(false);
    }
  };

  // ✅ Get current location using GPS (Manual Trigger)
  const getCurrentLocation = () => {
    setLocationLoading(true);
    setLocationError("");
    setLatitude("");
    setLongitude("");

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setLatitude(lat.toFixed(6));
        setLongitude(lng.toFixed(6));
        setLocationLoading(false);
        setLocationError("");
      },
      (error) => {
        setLocationLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError("Location access denied by user. Please allow location access or use manual entry.");
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError("Location information unavailable. Please try manual entry.");
            break;
          case error.TIMEOUT:
            setLocationError("Location request timed out. Please try again or use manual entry.");
            break;
          default:
            setLocationError("An unknown error occurred while getting location. Please use manual entry.");
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000
      }
    );
  };

  // ✅ Use common Kerala location
  const useKeralaLocation = () => {
    setLatitude("10.8505");
    setLongitude("76.2711");
    setLocationError("");
  };

  // ✅ Use common district locations
  const useDistrictLocation = () => {
    if (!district) {
      setLocationError("Please enter district first.");
      return;
    }

    // Common coordinates for Kerala districts
    const districtCoordinates = {
      'Thiruvananthapuram': { lat: 8.5241, lng: 76.9366 },
      'Kollam': { lat: 8.8932, lng: 76.6141 },
      'Pathanamthitta': { lat: 9.2642, lng: 76.7870 },
      'Alappuzha': { lat: 9.4980, lng: 76.3388 },
      'Kottayam': { lat: 9.5916, lng: 76.5222 },
      'Idukki': { lat: 9.9189, lng: 77.1025 },
      'Ernakulam': { lat: 9.9816, lng: 76.2999 },
      'Thrissur': { lat: 10.5276, lng: 76.2144 },
      'Palakkad': { lat: 10.7867, lng: 76.6548 },
      'Malappuram': { lat: 11.0710, lng: 76.0661 },
      'Kozhikode': { lat: 11.2588, lng: 75.7804 },
      'Wayanad': { lat: 11.6850, lng: 76.1320 },
      'Kannur': { lat: 11.8745, lng: 75.3704 },
      'Kasaragod': { lat: 12.4996, lng: 74.9869 }
    };

    const districtKey = Object.keys(districtCoordinates).find(
      key => key.toLowerCase().includes(district.toLowerCase()) || 
             district.toLowerCase().includes(key.toLowerCase())
    );

    if (districtKey) {
      const { lat, lng } = districtCoordinates[districtKey];
      setLatitude(lat.toFixed(6));
      setLongitude(lng.toFixed(6));
      setLocationError("");
    } else {
      setLocationError("District not found in our database. Please use GPS or manual entry.");
    }
  };

  // ✅ Clear location
  const clearLocation = () => {
    setLatitude("");
    setLongitude("");
    setLocationError("");
  };

  // ✅ Phone number validation
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(value);
    
    if (value.length > 0 && value.length !== 10) {
      setPhoneError("Phone number must be 10 digits.");
    } else {
      setPhoneError("");
    }
  };

  // ✅ Password validation
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.length > 0 && value.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
    } else {
      setPasswordError("");
    }
  };

  // ✅ Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!firstName.trim() || !lastName.trim()) {
      setError("❌ First Name and Last Name are required!");
      return;
    }
    if (!phone.trim() || phone.length !== 10) {
      setError("❌ Valid 10-digit phone number is required!");
      return;
    }
    if (password.length < 6) {
      setError("❌ Password must be at least 6 characters long!");
      return;
    }
    if (password !== confirmPassword) {
      setError("❌ Passwords do not match!");
      return;
    }
    if (pincode.length !== 6) {
      setError("❌ Pincode must be 6 digits!");
      return;
    }

    try {
      const userData = {
        firstName,
        middleName,
        lastName,
        email,
        phone,
        password,
        address,
        pincode,
        state,
        district,
        city
      };

      // Add location data if available
      if (latitude && longitude) {
        userData.latitude = latitude;
        userData.longitude = longitude;
      }

      const response = await api.post("/user", userData);
      console.log(response);
      

      if (response.status === 201) {
        setSuccess("✅ User Registered Successfully!");
        setError("");

        // Reset form
        setFirstName("");
        setMiddleName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setConfirmPassword("");
        setAddress("");
        setPincode("");
        setState("");
        setDistrict("");
        setCity("");
        setLatitude("");
        setLongitude("");
        setLocationError("");
      }
    } catch (err) {
      setError(err.response?.data?.message || "❌ Registration failed. Try again.");
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      {/* HEADER */}
      <header className="bg-white shadow-sm py-3 border-bottom border-success border-top border-warning border-5">
        <div className="container d-flex align-items-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png"
            alt="National Emblem of India"
            style={{ height: "70px" }}
            className="me-3"
          />
          <div>
            <h1 className="fs-4 fw-bold text-primary mb-0">Government of Kerala</h1>
            <h2 className="fs-6 text-secondary">കേരള സർക്കാർ</h2>
          </div>
        </div>
      </header>

      {/* MAIN FORM */}
      <main className="container my-5 flex-grow-1">
        <div className="card shadow-lg border-0 rounded-3">
          <div className="card-body p-4 p-md-5">
            <h2 className="card-title text-center text-dark mb-3 fw-bold">
              User Registration
            </h2>

            {/* Alerts */}
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <form onSubmit={handleSubmit}>
              {/* Name fields */}
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label fw-semibold">First Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label fw-semibold">Middle Name (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={middleName}
                    onChange={(e) => setMiddleName(e.target.value)}
                    placeholder="Optional"
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label fw-semibold">Last Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Email and Phone */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input
                    type="tel"
                    className={`form-control ${phoneError ? "is-invalid" : ""}`}
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="10-digit number"
                    required
                    maxLength="10"
                  />
                  {phoneError && (
                    <div className="invalid-feedback">{phoneError}</div>
                  )}
                  <div className="form-text">Enter 10-digit phone number without country code</div>
                </div>
              </div>

              {/* Password */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`form-control ${passwordError ? "is-invalid" : ""}`}
                    value={password}
                    onChange={handlePasswordChange}
                    required
                    minLength={6}
                  />
                  {passwordError && (
                    <div className="invalid-feedback">{passwordError}</div>
                  )}
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Confirm Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {/* Show password */}
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="showPass"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                <label className="form-check-label" htmlFor="showPass">
                  Show Passwords
                </label>
              </div>

              {/* Address */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Address</label>
                <textarea
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows="3"
                  required
                />
              </div>

              {/* Pincode, State, District, City */}
              <div className="row">
                <div className="col-md-3 mb-3">
                  <label className="form-label fw-semibold">Pincode</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pincode}
                    onChange={handlePincodeChange}
                    required
                    maxLength="6"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label fw-semibold">State</label>
                  <input
                    type="text"
                    className="form-control"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Auto-filled from pincode"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label fw-semibold">District</label>
                  <input
                    type="text"
                    className="form-control"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Auto-filled from pincode"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label fw-semibold">City/Town</label>
                  <input
                    type="text"
                    className="form-control"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter your city"
                  />
                </div>
              </div>

              {/* Location Section */}
              <div className="card border-0 bg-light mb-4">
                <div className="card-body">
                  <h5 className="card-title fw-semibold mb-3">
                    <i className="bi bi-geo-alt me-2 text-primary"></i>
                    Location Coordinates (Optional)
                  </h5>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Latitude</label>
                      <input
                        type="text"
                        className="form-control"
                        value={latitude}
                        onChange={(e) => setLatitude(e.target.value)}
                        placeholder="Manual entry or use buttons below"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Longitude</label>
                      <input
                        type="text"
                        className="form-control"
                        value={longitude}
                        onChange={(e) => setLongitude(e.target.value)}
                        placeholder="Manual entry or use buttons below"
                      />
                    </div>
                  </div>

                  <div className="d-flex gap-2 flex-wrap mb-3">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={getCoordinatesFromAddress}
                      disabled={geocodingLoading || (!state && !district && !city)}
                    >
                      {geocodingLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Getting from Address...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-map me-2"></i>
                          Get from Address
                        </>
                      )}
                    </button>
                    
                    <button
                      type="button"
                      className="btn btn-outline-success"
                      onClick={getCurrentLocation}
                      disabled={locationLoading}
                    >
                      {locationLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Getting GPS...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-crosshair2 me-2"></i>
                          Use Current Location
                        </>
                      )}
                    </button>
                    
                    <button
                      type="button"
                      className="btn btn-outline-info"
                      onClick={useDistrictLocation}
                      disabled={!district}
                    >
                      <i className="bi bi-geo me-2"></i>
                      Use {district || 'District'} Center
                    </button>
                    
                    <button
                      type="button"
                      className="btn btn-outline-warning"
                      onClick={useKeralaLocation}
                    >
                      <i className="bi bi-globe me-2"></i>
                      Use Kerala Center
                    </button>
                  </div>

                  <div className="d-flex gap-2 flex-wrap">
                    {(latitude || longitude) && (
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={clearLocation}
                      >
                        <i className="bi bi-x-circle me-2"></i>
                        Clear Coordinates
                      </button>
                    )}
                  </div>

                  {locationError && (
                    <div className="alert alert-warning mt-3 mb-0">
                      <i className="bi bi-exclamation-triangle me-2"></i>
                      {locationError}
                    </div>
                  )}

                  {latitude && longitude && (
                    <div className="alert alert-success mt-3 mb-0">
                      <i className="bi bi-check-circle me-2"></i>
                      Location coordinates captured! Latitude: {latitude}, Longitude: {longitude}
                    </div>
                  )}

                  <div className="form-text mt-2">
                    <strong>Options:</strong> 
                    <ul className="mb-0 mt-1">
                      <li>Enter coordinates manually (you can find them on Google Maps)</li>
                      <li>Use "Get from Address" to automatically fetch from your address</li>
                      <li>Use "Current Location" for precise GPS coordinates</li>
                      <li>Use district or Kerala center for approximate location</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary w-100 btn-lg fw-bold py-2"
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3">
        <div className="container">
          <p className="mb-0">&copy; {new Date().getFullYear()} Kerala Government Services Portal</p>
        </div>
      </footer>

      {/* Bootstrap Icons */}
      <link 
        rel="stylesheet" 
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" 
      />
    </div>
  );
}

export default UserRegistration;
