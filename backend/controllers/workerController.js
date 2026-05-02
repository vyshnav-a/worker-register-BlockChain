import workerData from "../model/worker.js";

import bcrypt from "bcryptjs";
import loginData from "../model/login.js";   // Login model
import Booking from "../model/booking.js";


import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import { ethers } from "ethers";
import mongoose from "mongoose";



export const registerWorker = async (req, res) => {
  let loginEntry = null;
  let worker = null;

  try {
    // ---------------- Blockchain setup ----------------
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const abiPath = path.join(
      __dirname,
      "../../blockchain/build/contracts/WorkerRegistry.json"
    );

    const contractABI = JSON.parse(fs.readFileSync(abiPath)).abi;

    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    const contract = new ethers.Contract(
      process.env.WORKER_CONTRACT_ADDRESS,
      contractABI,
      wallet
    );

    console.log("Contract instance created");

    // ---------------- Request data ----------------
    const {
      name,
      jobTitle,
      skill,
      email,
      password,
      phone,
      gender,
      aadhaarNumber,
      permanentAddress,
      temporaryAddress,
      location,
      paymentPerHour,
      experience,
    } = req.body;

    if (!aadhaarNumber) {
      throw new Error("Aadhaar number is required");
    }

    // const image = req.file ? req.file.filename : "";
    const image = req.files?.image
  ? req.files.image[0].filename
  : "";

const aadhaarImage = req.files?.aadhaarImage
  ? req.files.aadhaarImage[0].filename
  : "";

    // ---------------- IDs ----------------
    const workerId = new mongoose.Types.ObjectId();
    const workerIdOnChain = Number(
      BigInt("0x" + workerId.toString().slice(-12))
    );

    // ---------------- Login (Mongo) ----------------
    const hashedPassword = await bcrypt.hash(password, 10);

    loginEntry = await loginData.create({
      username: email,
      password: hashedPassword,
      role: "worker",
      workerId: workerId.toString(),
    });

    // ---------------- Worker (Mongo - minimal) ----------------
    worker = await workerData.create({
      _id: workerId,
      commonKey: loginEntry._id,
      image,
      hourlyRate: Number(paymentPerHour) || 2000,
      available: true,
        aadhaarImage, 
    });

    // ---------------- Location parsing ----------------
    let parsedLocation = {};
    try {
      parsedLocation = location ? JSON.parse(location) : {};
    } catch { }

    // ---------------- Blockchain write ----------------
    console.log("Sending transaction to blockchain...");

    const tx = await contract.createWorker(workerIdOnChain, {
      name,
      jobTitle,
      skill,
      email,
      phone,
      image,
      gender: gender === "Male" ? 0 : gender === "Female" ? 1 : 2,
      aadhaarNumber,
      permanentAddress,
      temporaryAddress,
      clearanceCertificate: "",
      clearanceStatus: 0,
      locationName: parsedLocation.name || "",
      latitude: parsedLocation.latitude || "",
      longitude: parsedLocation.longitude || "",
      hourlyRate: Number(paymentPerHour) || 2000,
      available: true,
      experience: experience || "",
    });

    await tx.wait();

    return res.status(201).json({
      message: "Worker registered successfully",
      workerId,
      blockchainWorkerId: workerIdOnChain,
      txHash: tx.hash,
    });

  } catch (err) {
    console.error("Registration error:", err);

    // 🔁 rollback
    if (loginEntry?._id) await loginData.findByIdAndDelete(loginEntry._id);
    if (worker?._id) await workerData.findByIdAndDelete(worker._id);

    return res.status(500).json({
      error: err.message || "Worker registration failed",
    });
  }
};


const getContract = async () => {
  const abiPath = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../../blockchain/build/contracts/WorkerRegistry.json"
  );

  if (!fs.existsSync(abiPath)) {
    throw new Error(`ABI file not found at ${abiPath}`);
  }

  const workerRegistry = JSON.parse(fs.readFileSync(abiPath, "utf8"));
  const contractABI = workerRegistry.abi;

  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

  return new ethers.Contract(
    process.env.WORKER_CONTRACT_ADDRESS,
    contractABI,
    wallet
  );
};


// Helper to merge blockchain data
const mergeBlockchainData = async (worker, contract) => {
  try {
    const workerIdOnChain = Number(BigInt("0x" + worker._id.toString().slice(-12)));
    const chainData = await contract.getWorker(workerIdOnChain);

    return {
      ...worker,
      name: chainData.name,
      jobTitle: chainData.jobTitle,
      skill: chainData.skill,
      email: chainData.email,
      phone: chainData.phone,
      experience: chainData.experience,
      aadhaarNumber: chainData.aadhaarNumber,
      gender: chainData.gender === 0n ? "Male" : chainData.gender === 1n ? "Female" : "Other",
      permanentAddress: chainData.permanentAddress,
      temporaryAddress: chainData.temporaryAddress,
    };
  } catch (error) {
    console.error(`Blockchain fetch failed for worker ${worker._id}:`, error.message);
    return worker;
  }
};


//✅ Get All Workers
export const getWorkersall = async (req, res) => {
  try {
    const workers = await workerData.find().populate("commonKey").lean();

    try {
      const contract = await getContract();
      const mergedWorkers = await Promise.all(workers.map(w => mergeBlockchainData(w, contract)));
      res.status(200).json(mergedWorkers);

    } catch (contractError) {
      console.error("Blockchain connection failed:", contractError);
      res.status(200).json(workers);
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getWorkers = async (req, res) => {
  try {
    const workers = await workerData
      .find()
      .populate({
        path: "commonKey",
        match: { verify: true },
        select: "verify"
      })
      .lean();

    const verifiedWorkers = workers.filter((w) => w.commonKey !== null);

    try {
      const contract = await getContract();
      const mergedWorkers = await Promise.all(verifiedWorkers.map(w => mergeBlockchainData(w, contract)));
      res.status(200).json(mergedWorkers);
    } catch (err) {
      res.status(200).json(verifiedWorkers);
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ Get Worker by ID
export const getWorkerById = async (req, res) => {
  try {
    const worker = await workerData.findById(req.params.id).populate("commonKey").lean();
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    try {
      const contract = await getContract();
      const mergedWorker = await mergeBlockchainData(worker, contract);
      res.status(200).json(mergedWorker);
    } catch (err) {
      res.status(200).json(worker);
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Worker
export const updateWorker = async (req, res) => {
  try {
    const worker = await workerData.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }
    res.status(200).json(worker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const deleteWorker = async (req, res) => {
  try {
    // Find the worker first
    const worker = await workerData.findById(req.params.id);
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    // Delete the worker document
    await workerData.findByIdAndDelete(req.params.id);

    // Delete the associated login document
    if (worker.commonKey) {
      await loginData.findByIdAndDelete(worker.commonKey);
    }

    res.status(200).json({ message: "Worker and login deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getWorkerByLoginId = async (req, res) => {
  console.log(req.params.id);

  try {
    const worker = await workerData.findOne({ commonKey: req.params.id }).populate("commonKey").lean();
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    try {
      const contract = await getContract();
      const mergedWorker = await mergeBlockchainData(worker, contract);
      res.status(200).json(mergedWorker);
    } catch (err) {
      res.status(200).json(worker);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
export const getVerifiedWorkers = async (req, res) => {
  console.log('vvvvvvvvvvvvvvv');
  try {
    const workers = await workerData
      .find()
      .populate({
        path: "commonKey",
        match: { verify: true },

      }).lean();
    console.log(workers);

    // Filter out workers where populate returned null
    const verifiedWorkers = workers.filter(w => w.commonKey !== null);

    try {
      const contract = await getContract();
      const mergedWorkers = await Promise.all(verifiedWorkers.map(w => mergeBlockchainData(w, contract)));
      res.status(200).json(mergedWorkers);
    } catch (err) {
      res.status(200).json(verifiedWorkers);
    }

  } catch (error) {
    console.error("Error fetching verified workers:", error);
    res.status(500).json({ message: error.message });
  }
};



// ✅ Upload Police Clearance Certificate
export const uploadPCC = async (req, res) => {
  console.log('upload');

  try {
    const workerId = req.params.id;
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const updatedWorker = await workerData.findByIdAndUpdate(
      workerId,
      {
        clearanceCertificate: req.file.filename,
        clearanceStatus: "Completed",
      },
      { new: true }
    );

    res.status(200).json({
      message: "PCC uploaded successfully",
      worker: updatedWorker,
    });
  } catch (error) {
    console.error("Error uploading PCC:", error);
    res.status(500).json({ message: "Error uploading PCC", error });
  }
};

// ---------------------------ADIL-----------------------------------------------
export const getRequest = async (req, res) => {
  const { id } = req.params;
  console.log("Worker ID:", id);

  try {
    // Fetch all bookings for a worker
    const getreq = await Booking.find({ worker: id })
      .populate("user", "firstName phone")   // optional: add user data
      .populate("worker", "name jobTitle image hourlyRate"); // optional: worker details

    console.log(getreq);

    // If no requests found
    if (!getreq || getreq.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No booking requests found for this worker.",
        data: []
      });
    }

    // Success response
    return res.status(200).json({
      success: true,
      message: "Booking requests fetched successfully.",
      data: getreq
    });

  } catch (e) {
    console.log(e);

    // Error response
    return res.status(500).json({
      success: false,
      message: "Server error while fetching booking requests.",
      error: e.message
    });
  }
};


export const updateBookingStatusbyWorker = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Add "cancelled" to valid statuses
    const validStatuses = ["pending", "accepted", "rejected", "completed", "cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be: pending, accepted, rejected, completed, or cancelled"
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).populate("worker", "name jobTitle phone")
      .populate("user", "name email phone");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      message: `Booking ${status} successfully`,
      data: booking
    });

  } catch (err) {
    console.error("❌ Error updating booking:", err);
    res.status(500).json({
      success: false,
      message: "Server error while updating booking"
    });
  }
};


export const getWorkerPayments = async (req, res) => {
  try {
    const { workerId } = req.params;

    const payments = await Booking.find({
      worker: workerId,
      paymentStatus: "completed"
    })
      .populate("user", "firstName phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: payments
    });

  } catch (error) {
    console.log("Error getting payment history:", error);
    return res.status(500).json({
      success: false,
      message: "Server error fetching payment history"
    });
  }
};






import { uploadDir } from "../middleware/upload.js";
import Feedback from "../model/Feedback.js";
import Complaint from "../model/complaint.js";

// ⬇️ Updated updateWorkerProfile to sync with Blockchain ONLY (No Mongo Update)
export const updateWorkerProfile = async (req, res) => {
  try {
    const workerId = req.params.id;

    // Find existing worker (Just for ID and existence check)
    const worker = await workerData.findById(workerId);
    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found",
      });
    }

    // ---------------- Blockchain Update Only ----------------
    try {
      const contract = await getContract();
      const workerIdOnChain = Number(BigInt("0x" + worker._id.toString().slice(-12)));

      // 1. Fetch current blockchain data
      const currentChainData = await contract.getWorker(workerIdOnChain);

      // Clone body for response construction
      const updateData = { ...req.body };

      // Parse location for response construction if needed
      let parsedLocation = {};
      if (req.body.location) {
        try {
          parsedLocation = JSON.parse(req.body.location);
          updateData.location = parsedLocation;
        } catch (err) {
          return res.status(400).json({ success: false, message: "Invalid location format" });
        }
      }

      // 2. Handle Image Upload & Deletion based on BLOCKCHAIN data
      // We look at currentChainData.image for the old file, not Mongo.
      if (req.file) {
        if (currentChainData.image) {
          const oldPath = path.join(uploadDir, currentChainData.image);
          if (fs.existsSync(oldPath)) {
            try {
              fs.unlinkSync(oldPath);
            } catch (unlinkErr) {
              console.error("Failed to delete old image:", unlinkErr);
            }
          }
        }
        updateData.image = req.file.filename;
      } else {
        // Keep existing image if not provided
        updateData.image = currentChainData.image;
      }

      // Helper: prefer new value, else keep existing chain value
      const getVal = (newVal, chainVal) => (newVal !== undefined ? newVal : chainVal);

      // Gender Enum Mapping
      let newGender = currentChainData.gender;
      if (req.body.gender) {
        const g = req.body.gender;
        newGender = g === "Male" ? 0 : g === "Female" ? 1 : 2;
      }

      // Clearance Enum Mapping
      let newClearanceStatus = currentChainData.clearanceStatus;
      if (req.body.clearanceStatus) {
        newClearanceStatus = req.body.clearanceStatus === "Completed" ? 1 : 0;
      }

      // Location Handling (Chain uses struct, Frontend sends JSON)
      const locName = parsedLocation.name !== undefined ? parsedLocation.name : currentChainData.location.name;
      const locLat = parsedLocation.latitude !== undefined ? parsedLocation.latitude : currentChainData.location.latitude;
      const locLng = parsedLocation.longitude !== undefined ? parsedLocation.longitude : currentChainData.location.longitude;

      // Prepare Input Struct
      const workerInput = {
        name: getVal(req.body.name, currentChainData.name),
        jobTitle: getVal(req.body.jobTitle, currentChainData.jobTitle),
        skill: getVal(req.body.skill, currentChainData.skill),
        email: getVal(req.body.email, currentChainData.email),
        phone: getVal(req.body.phone, currentChainData.phone),
        image: updateData.image, // Already handled above
        gender: newGender,
        aadhaarNumber: getVal(req.body.aadhaarNumber, currentChainData.aadhaarNumber),
        permanentAddress: getVal(req.body.permanentAddress, currentChainData.permanentAddress),
        temporaryAddress: getVal(req.body.temporaryAddress, currentChainData.temporaryAddress),
        clearanceCertificate: currentChainData.clearanceCertificate,
        clearanceStatus: newClearanceStatus,
        locationName: locName,
        latitude: locLat,
        longitude: locLng,
        hourlyRate: req.body.hourlyRate ? Number(req.body.hourlyRate) : req.body.paymentPerHour ? Number(req.body.paymentPerHour) : currentChainData.hourlyRate,
        available: req.body.available !== undefined ? req.body.available : currentChainData.available,
        experience: getVal(req.body.experience, currentChainData.experience)
      };

      console.log("Updating blockchain worker (NO MONGO):", workerIdOnChain, workerInput);

      const tx = await contract.updateWorker(workerIdOnChain, workerInput);
      await tx.wait();
      console.log("Blockchain update confirmed:", tx.hash);

      // Return the updated data (constructed)
      // We need to match the structure that the frontend expects
      const responseData = {
        _id: worker._id,
        ...updateData,
        image: updateData.image,
        location: {
          name: locName,
          latitude: locLat,
          longitude: locLng
        },
        hourlyRate: workerInput.hourlyRate,
        gender: req.body.gender || (newGender === 0n ? "Male" : newGender === 1n ? "Female" : "Other"),
        // Add other fields if necessary
      };

      return res.json({
        success: true,
        message: "Worker profile updated on Blockchain successfully",
        data: responseData,
      });

    } catch (bcErr) {
      console.error("⚠️ Blockchain update failed:", bcErr);
      return res.status(500).json({
        success: false,
        message: "Blockchain update failed",
        error: bcErr.message
      });
    }

  } catch (err) {
    console.error("Error updating worker:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


export const getWorkerProfile = async (req, res) => {
  try {
    const workerId = req.params.workerId;
    console.log(workerId);


    const worker = await workerData.findById(workerId).lean();
    console.log(worker);
    // returns plain JS object

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found",
      });
    }

    // Ensure location exists
    if (!worker.location) {
      worker.location = { name: "", latitude: "", longitude: "" };
    }

    try {
      const contract = await getContract();
      const mergedWorker = await mergeBlockchainData(worker, contract);
      return res.status(200).json(mergedWorker);
    } catch (err) {
      return res.status(200).json(worker);
    }

  } catch (err) {
    console.error("Get worker profile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const getfeedback = async (req, res) => {
  const { workerId } = req.params;

  try {
    const feedback = await Feedback.find({ workerId })
      .populate("userId", "firstName")
      .populate("bookingId", "workDescription date")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: feedback.length,
      data: feedback,
    });

  } catch (e) {
    console.error("Feedback fetch error:", e);
    return res.status(500).json({
      success: false,
      message: "Server error fetching feedback",
    });
  }
};

export const getWorkerComplaints = async (req, res) => {
  try {
    const { workerId } = req.params;

    const complaints = await Complaint.find({ workerId })
      .populate("userId", "firstName lastName email")
      .populate("bookingId");

    res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Failed to fetch worker complaints",
    });
  }
};



export const replyToComplaint = async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { reply } = req.body; // reply contains the text

    const updated = await Complaint.findByIdAndUpdate(
      complaintId,
      {
        $set: {
          "reply.text": reply,
          "reply.dateReplied": new Date(),
        }
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Reply submitted",
      data: updated,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Failed to send reply",
    });
  }
};
