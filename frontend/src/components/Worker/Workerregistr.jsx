
import React, { useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import api from "../../api";

function Workerregistr() {
  const [name, setName] = useState("");
  const [confirmName, setConfirmName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [skill, setSkill] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [confirmAadhaar, setConfirmAadhaar] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [temporaryAddress, setTemporaryAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [photo, setPhoto] = useState(null);
  const [gender, setGender] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  
  // Worker professional fields - SINGLE working location
  const [paymentPerHour, setPaymentPerHour] = useState("");
  const [workingLocation, setWorkingLocation] = useState({
    name: "",
    latitude: "",
    longitude: ""
  });
  const [locationLoading, setLocationLoading] = useState(false);
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
const [aadhaarImage, setAadhaarImage] = useState(null);
  // ✅ Get coordinates from working location name
  const getCoordinatesFromLocationName = async () => {
    if (!workingLocation.name) {
      setError("Please enter working location name first.");
      return;
    }

    setGeocodingLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/search`,
        {
          params: {
            q: `${workingLocation.name}, Kerala, India`,
            format: 'json',
            limit: 1,
            countrycodes: 'in'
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
        setWorkingLocation({
          ...workingLocation,
          latitude: parseFloat(lat).toFixed(6),
          longitude: parseFloat(lon).toFixed(6)
        });
      } else {
        setError(`Location "${workingLocation.name}" not found. Please enter coordinates manually.`);
      }
    } catch (error) {
      if (error.response?.status === 403) {
        setError("Geocoding service temporarily unavailable. Please enter coordinates manually.");
      } else {
        setError("Failed to fetch coordinates. Please enter coordinates manually.");
      }
    } finally {
      setGeocodingLoading(false);
    }
  };

  // ✅ Use current GPS location for working location
  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    setLocationLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setWorkingLocation({
          ...workingLocation,
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6)
        });
        setLocationLoading(false);
      },
      (error) => {
        setLocationLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError("Location access denied. Please enter coordinates manually.");
            break;
          case error.POSITION_UNAVAILABLE:
            setError("Location information unavailable. Please enter coordinates manually.");
            break;
          case error.TIMEOUT:
            setError("Location request timed out. Please try again or enter coordinates manually.");
            break;
          default:
            setError("Failed to get current location. Please enter coordinates manually.");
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

  // ✅ Clear coordinates
  const clearLocationCoordinates = () => {
    setWorkingLocation({
      ...workingLocation,
      latitude: "",
      longitude: ""
    });
  };

  // ✅ Validate coordinates
  const isValidCoordinate = (lat, lng) => {
    if (!lat || !lng) return true; // Coordinates are optional
    const numLat = parseFloat(lat);
    const numLng = parseFloat(lng);
    return !isNaN(numLat) && numLat >= -90 && numLat <= 90 && 
           !isNaN(numLng) && numLng >= -180 && numLng <= 180;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    // Validation
    if (name !== confirmName) { setError("❌ Names do not match!"); setSubmitting(false); return; }
    if (password !== confirmPassword) { setError("❌ Passwords do not match!"); setSubmitting(false); return; }
    if (aadhaar !== confirmAadhaar) { setError("❌ Aadhaar numbers do not match!"); setSubmitting(false); return; }
    if (aadhaar.length !== 12) { setError("❌ Aadhaar must be 12 digits!"); setSubmitting(false); return; }
    if (mobile.length !== 10) { setError("❌ Mobile number must be 10 digits!"); setSubmitting(false); return; }
    if (pincode.length !== 6) { setError("❌ Pincode must be 6 digits!"); setSubmitting(false); return; }
    if (!photo) { setError("❌ Please upload a photo!"); setSubmitting(false); return; }
    if (!gender) { setError("❌ Please select gender!"); setSubmitting(false); return; }
    if (!paymentPerHour || paymentPerHour <= 0) { setError("❌ Please enter valid payment per hour!"); setSubmitting(false); return; }
    if (!workingLocation.name.trim()) { setError("❌ Please enter your working location!"); setSubmitting(false); return; }
    
    // Validate coordinates
    if (!isValidCoordinate(workingLocation.latitude, workingLocation.longitude)) {
      setError("❌ Invalid coordinates. Latitude must be between -90 and 90, Longitude between -180 and 180.");
      setSubmitting(false);
      return;
    }

    setError("");

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("jobTitle", jobTitle);
      formData.append("skill", skill);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("phone", mobile);
      formData.append("gender", gender);
      formData.append("aadhaarNumber", aadhaar);
      formData.append("permanentAddress", address);
      formData.append("temporaryAddress", temporaryAddress);
      formData.append("pincode", pincode);
      formData.append("state", state);
      formData.append("district", district);
      formData.append("paymentPerHour", paymentPerHour);
      formData.append("workingLocation", JSON.stringify(workingLocation));
      formData.append("image", photo);
      formData.append("aadhaarImage", aadhaarImage);

      const response = await api.post("/workers", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(response.data.message || "✅ Worker Registered Successfully!");
      
      // Reset form
      setName(""); setConfirmName(""); setJobTitle(""); setSkill("");
      setEmail(""); setPassword(""); setConfirmPassword("");
      setAadhaar(""); setConfirmAadhaar(""); setMobile("");
      setAddress(""); setTemporaryAddress(""); setPincode("");
      setState(""); setDistrict(""); setPhoto(null); setGender("");
      setPaymentPerHour(""); 
      setWorkingLocation({ name: "", latitude: "", longitude: "" });
      
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "❌ Registration failed!");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAadhaarChange = (e, setter) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 12) setter(value);
  };

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) setMobile(value);
  };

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
        } else {
          setState(""); setDistrict("");
        }
      } catch (err) {
        console.error("Error fetching PIN code data:", err);
        setState(""); setDistrict("");
      }
    } else { setState(""); setDistrict(""); }
  };

  const handlePaymentChange = (e) => {
    const value = e.target.value.replace(/[^\d.]/g, "");
    if (value === "" || (value.match(/\./g) || []).length <= 1) {
      setPaymentPerHour(value);
    }
  };

  return (
    <div className="bg-light">
      <header className="bg-white shadow-sm py-3 border-bottom border-success border-top border-warning border-5">
        <div className="container d-flex align-items-center">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png" 
            alt="National Emblem of India" 
            style={{ height: '70px' }}
            className="me-3"
          />
          <div>
            <h1 className="fs-4 fw-bold text-primary mb-0">Government of Kerala</h1>
            <h2 className="fs-6 text-secondary">കേരള സർക്കാർ</h2>
          </div>
        </div>
      </header>

      <main className="container my-5">
        <div className="card shadow-lg border-0 rounded-3">
          <div className="card-body p-4 p-md-5">
            <h2 className="card-title text-center text-dark mb-2 fw-bold">Worker Registration Form</h2>
            <p className="card-subtitle text-center text-muted mb-4">श्रमिक पंजीकरण पोर्टल</p>
            
            <form onSubmit={handleSubmit}>
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Personal Details Section */}
              <fieldset className="mb-4">
                <legend className="fs-5 fw-semibold text-primary border-bottom pb-2 mb-3">Personal Details</legend>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name (पूरा नाम)</label>
                  <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Confirm Name (नाम की पुष्टि करें)</label>
                  <input type="text" className="form-control" value={confirmName} onChange={(e) => setConfirmName(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Date of Birth (जन्म की तारीख)</label>
                  <input type="date" className="form-control" required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold me-3">Gender (लिंग)</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input type="radio" id="male" name="gender" value="Male" className="form-check-input" checked={gender==="Male"} onChange={(e)=>setGender(e.target.value)} />
                      <label htmlFor="male" className="form-check-label">Male</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input type="radio" id="female" name="gender" value="Female" className="form-check-input" checked={gender==="Female"} onChange={(e)=>setGender(e.target.value)} />
                      <label htmlFor="female" className="form-check-label">Female</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input type="radio" id="other" name="gender" value="Other" className="form-check-input" checked={gender==="Other"} onChange={(e)=>setGender(e.target.value)} />
                      <label htmlFor="other" className="form-check-label">Other</label>
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Professional Details Section */}
              <fieldset className="mb-4">
                <legend className="fs-5 fw-semibold text-primary border-bottom pb-2 mb-3">Professional Details</legend>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Job Title (काम का शीर्षक)</label>
                  <input type="text" className="form-control" value={jobTitle} onChange={(e)=>setJobTitle(e.target.value)} required 
                    placeholder="e.g., Electrician, Plumber, Carpenter" />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Skill (कौशल)</label>
                  <input type="text" className="form-control" value={skill} onChange={(e)=>setSkill(e.target.value)} required 
                    placeholder="e.g., Wiring, Pipe Fitting, Wood Work" />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Payment Per Hour (प्रति घंटा भुगतान)</label>
                  <div className="input-group">
                    <span className="input-group-text">₹</span>
                    <input type="text" className="form-control" value={paymentPerHour} onChange={handlePaymentChange} required 
                      placeholder="Enter amount in rupees" />
                    <span className="input-group-text">/ hour</span>
                  </div>
                  <div className="form-text">Enter your expected payment rate per hour of work</div>
                </div>
                
                {/* Single Working Location with Coordinates */}
                <div className="card border-light bg-light mb-3">
                  <div className="card-body">
                    <h6 className="card-title fw-semibold mb-3">Working Location (काम का स्थान)</h6>
                    <div className="form-text mb-3">
                      This location will be used to find you nearby job opportunities. You can add coordinates manually or use the buttons to auto-fill.
                    </div>
                    
                    {/* Location Name */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Location Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={workingLocation.name}
                        onChange={(e) => setWorkingLocation({...workingLocation, name: e.target.value})}
                        placeholder="e.g., Kochi City Center, Trivandrum Suburb, etc."
                        required
                      />
                      <div className="form-text">Enter the main area where you are available to work</div>
                    </div>

                    {/* Coordinates */}
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Latitude (अक्षांश)</label>
                        <input
                          type="text"
                          className="form-control"
                          value={workingLocation.latitude}
                          onChange={(e) => setWorkingLocation({...workingLocation, latitude: e.target.value})}
                          placeholder="e.g., 9.931233"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Longitude (देशांतर)</label>
                        <input
                          type="text"
                          className="form-control"
                          value={workingLocation.longitude}
                          onChange={(e) => setWorkingLocation({...workingLocation, longitude: e.target.value})}
                          placeholder="e.g., 76.267303"
                        />
                      </div>
                    </div>

                    {/* Coordinate Actions */}
                    <div className="d-flex gap-2 flex-wrap mb-3">
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={getCoordinatesFromLocationName}
                        disabled={!workingLocation.name || geocodingLoading}
                      >
                        {geocodingLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Getting Coordinates...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-map me-2"></i>
                            Get from Location Name
                          </>
                        )}
                      </button>
                      
                      <button
                        type="button"
                        className="btn btn-outline-success"
                        onClick={useCurrentLocation}
                        disabled={locationLoading}
                      >
                        {locationLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Getting Current Location...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-crosshair2 me-2"></i>
                            Use My Current Location
                          </>
                        )}
                      </button>
                      
                      {(workingLocation.latitude || workingLocation.longitude) && (
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={clearLocationCoordinates}
                        >
                          <i className="bi bi-x-circle me-2"></i>
                          Clear Coordinates
                        </button>
                      )}
                    </div>

                    {/* Coordinate Help Text */}
                    <div className="form-text">
                      <strong>Note:</strong> Coordinates help in better job matching. 
                      <strong> Format:</strong> Latitude (-90 to 90), Longitude (-180 to 180)<br/>
                      <strong>Example:</strong> Kochi - Lat: 9.9312, Lng: 76.2673
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Login Credentials Section */}
              <fieldset className="mb-4">
                <legend className="fs-5 fw-semibold text-primary border-bottom pb-2 mb-3">Login Credentials</legend>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email (ईमेल)</label>
                  <input type="email" className="form-control" value={email} onChange={(e)=>setEmail(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Username (यूजरनेम)</label>
                  <input type="text" className="form-control" value={email} disabled placeholder="Using Email as Username" />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Password (पासवर्ड)</label>
                        <input type={showPassword ? "text" : "password"} className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Confirm Password (कन्फर्म पासवर्ड)</label>
                        <input type={showPassword ? "text" : "password"} className="form-control" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                    </div>
                </div>
                <div className="form-check mb-3">
                  <input type="checkbox" className="form-check-input" id="showPass" checked={showPassword} onChange={() => setShowPassword(!showPassword)} />
                  <label className="form-check-label" htmlFor="showPass">Show Passwords (पासवर्ड दिखाएँ)</label>
                </div>
              </fieldset>

              {/* Contact & Identity Section */}
              <fieldset className="mb-4">
                <legend className="fs-5 fw-semibold text-primary border-bottom pb-2 mb-3">Contact & Identity</legend>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Aadhaar Number (आधार संख्या)</label>
                        <input type="text" className="form-control" value={aadhaar} onChange={(e) => handleAadhaarChange(e, setAadhaar)} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label fw-semibold">Confirm Aadhaar Number (कन्फर्म आधार)</label>
                        <input type="text" className="form-control" value={confirmAadhaar} onChange={(e) => handleAadhaarChange(e, setConfirmAadhaar)} required />
                    </div>
                </div>
                <div className="mb-3">
  <label className="form-label fw-semibold">
    Upload Aadhaar Image (आधार कार्ड फोटो)
  </label>
  <input
    type="file"
    className="form-control"
    accept="image/*"
    onChange={(e) => setAadhaarImage(e.target.files[0])}
    required
  />
</div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Mobile Number (मोबाइल नंबर)</label>
                  <input type="text" className="form-control" value={mobile} onChange={handleMobileChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Permanent Address (स्थायी पता)</label>
                  <textarea className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} rows="3" required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Temporary Address (अस्थायी पता)</label>
                  <textarea className="form-control" value={temporaryAddress} onChange={(e) => setTemporaryAddress(e.target.value)} rows="2" />
                </div>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Pincode (पिन कोड)</label>
                    <input type="text" className="form-control" value={pincode} onChange={handlePincodeChange} required />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">State (राज्य)</label>
                    <input type="text" className="form-control" value={state} readOnly placeholder="Auto-filled" />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">District (जिला)</label>
                    <input type="text" className="form-control" value={district} readOnly placeholder="Auto-filled" />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Upload Photo (फोटो अपलोड करें)</label>
                  <input type="file" className="form-control" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} required />
                </div>
              </fieldset>

              <button type="submit" className="btn btn-primary w-100 btn-lg fw-bold py-2" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Registering...
                  </>
                ) : (
                  "Register as Worker"
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      <footer className="bg-dark text-white text-center py-3">
        <div className="container">
            <p className="mb-0">&copy; {new Date().getFullYear()} Content Owned by Ministry of Labour & Employment, Government of India.</p>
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

export default Workerregistr;