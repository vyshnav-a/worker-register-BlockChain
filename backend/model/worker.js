
import mongoose, { Schema } from 'mongoose';

// Worker schema
const workerSchema = new Schema({
  commonKey: {
    type: Schema.Types.ObjectId,
    ref: "Login",
  },
  name: {
    type: String,
  },
  jobTitle: {
    type: String,
  },
  skill: {
    type: String,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  image: {
    type: String,
    required: true, // Path to the image file (stored as a string)
  },
  aadhaarImage:{
    type: String,
    // required: true,
  },
  // New fields
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
  },
  aadhaarNumber: {
    type: String,
  },
  permanentAddress: {
    type: String,
  },
  temporaryAddress: {
    type: String,
  },
  // 🆕 Add these new fields
  clearanceCertificate: {
    type: String, // path or URL to uploaded PCC file
  },
  clearanceStatus: {
    type: String,
    enum: ["Pending", "Completed"],
    default: "Pending",
  },
  location: {
    name: { type: String },
    latitude: { type: String },
    longitude: { type: String }
  },

  hourlyRate: {
    type: Number,
    default: 2000
  },
  available: {
    type: Boolean,
    default: true
  },
  ratingCount: {
    type: Number,
    default: 0,
  },
  avgRating: {
    type: Number,
    default: 0,

  },blacklisted: {
  type: Boolean,
  default: false
},
  experience: {
    type: String,
    default: "2+ years"
  }
}, { timestamps: true });

// Add pre-save to handle skills array
workerSchema.pre('save', function (next) {
  if (this.skill && (!this.skills || this.skills.length === 0)) {
    this.skills = [this.skill];
  }
  next();

});

// Create the Worker model
const workerData = mongoose.model('Worker', workerSchema);

export default workerData;
