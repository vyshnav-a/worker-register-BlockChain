
import Booking from "../model/booking.js";
import Complaint from "../model/complaint.js";
import Feedback from "../model/Feedback.js";
import Worker from "../model/worker.js";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import { ethers } from "ethers";
import mongoose from "mongoose";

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

const mergeBlockchainData = async (worker, contract) => {
  try {
    if (!worker || !worker._id) return worker;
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
    console.error(`Blockchain fetch failed for worker ${worker?._id}:`, error.message);
    return worker;
  }
};

// 🟢 Create new booking
export const createBooking = async (req, res) => {
  try {
    const {
      userId,
      workerId,
      date,
      time,
      address,
      description,
      // duration,
      // totalAmount,
      status = "pending"
    } = req.body;

    console.log("📦 Booking request:", req.body);

    // Validate required fields
    if (!userId || !workerId || !date || !time || !address || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Check if worker exists
    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found"
      });
    }

    // Check if worker is available (you might want to check for time conflicts)
    const existingBooking = await Booking.findOne({
      worker: workerId,
      date: new Date(date),
      status: { $in: ["pending", "accepted"] }
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "Worker is already booked for this date"
      });
    }

    // Create new booking
    const newBooking = new Booking({
      user: userId,
      worker: workerId,
      date: new Date(date),
      time: time,
      workDescription: description,
      address: address,
      duration: 0,
      totalAmount: 0,
      status: status
    });

    await newBooking.save();

    // Populate the booking with worker details for response
    const populatedBooking = await Booking.findById(newBooking._id)
      .populate("worker", "name jobTitle phone email image")
      .populate("user", "name email phone");

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: populatedBooking
    });

  } catch (err) {
    console.error("❌ Error creating booking:", err);
    res.status(500).json({
      success: false,
      message: "Server error while creating booking"
    });
  }
};

// 🟡 Get all bookings with filters
export const getBookings = async (req, res) => {
  try {
    const {
      userId,
      workerId,
      status,
      date,
      page = 1,
      limit = 10
    } = req.query;

    const filter = {};

    if (userId) filter.user = userId;
    if (workerId) filter.worker = workerId;
    if (status) filter.status = status;
    if (date) filter.date = new Date(date);

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const bookings = await Booking.find(filter)
      .populate("worker", "name jobTitle phone email image temporaryAddress")
      .populate("user", "name email phone address")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    try {
      const contract = await getContract();
      const bookingsWithChainData = await Promise.all(
        bookings.map(async (booking) => {
          if (booking.worker) {
            booking.worker = await mergeBlockchainData(booking.worker, contract);
          }
          return booking;
        })
      );

      const total = await Booking.countDocuments(filter);

      return res.status(200).json({
        success: true,
        count: bookingsWithChainData.length,
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        data: bookingsWithChainData
      });
    } catch (err) {
      console.error("Blockchain fetch error in getBookings:", err);
      const total = await Booking.countDocuments(filter);
      return res.status(200).json({
        success: true,
        count: bookings.length,
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        data: bookings
      });
    }

  } catch (err) {
    console.error("❌ Error fetching bookings:", err);
    res.status(500).json({
      success: false,
      message: "Server error while fetching bookings"
    });
  }
};

// 🟠 Get booking by ID
export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id)
      .populate("worker", "name jobTitle phone email image temporaryAddress skills experience rating")
      .populate("user", "name email phone address")
      .lean();

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    try {
      const contract = await getContract();
      if (booking.worker) {
        booking.worker = await mergeBlockchainData(booking.worker, contract);
      }
    } catch (err) {
      console.error("Blockchain fetch error in getBookingById:", err);
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });

  } catch (err) {
    console.error("❌ Error fetching booking:", err);
    res.status(500).json({
      success: false,
      message: "Server error while fetching booking"
    });
  }
};

// 🔵 Update booking status
// export const updateBookingStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     const validStatuses = ["pending", "accepted", "rejected", "completed"];

//     if (!validStatuses.includes(status)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid status. Must be: pending, accepted, rejected, or completed"
//       });
//     }

//     const booking = await Booking.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true, runValidators: true }
//     ).populate("worker", "name jobTitle phone")
//      .populate("user", "name email phone");

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: `Booking ${status} successfully`,
//       data: booking
//     });

//   } catch (err) {
//     console.error("❌ Error updating booking:", err);
//     res.status(500).json({
//       success: false,
//       message: "Server error while updating booking"
//     });
//   }
// };

// 🔴 Delete booking
export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully"
    });

  } catch (err) {
    console.error("❌ Error deleting booking:", err);
    res.status(500).json({
      success: false,
      message: "Server error while deleting booking"
    });
  }
};

// 📊 Get booking statistics
export const getBookingStats = async (req, res) => {
  try {
    const { workerId, userId } = req.query;

    const matchStage = {};
    if (workerId) matchStage.worker = mongoose.Types.ObjectId(workerId);
    if (userId) matchStage.user = mongoose.Types.ObjectId(userId);

    const stats = await Booking.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          totalRevenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    const totalBookings = await Booking.countDocuments(matchStage);
    const completedBookings = await Booking.countDocuments({ ...matchStage, status: "completed" });
    const totalRevenue = await Booking.aggregate([
      { $match: { ...matchStage, status: "completed" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalBookings,
        completedBookings,
        pendingBookings: await Booking.countDocuments({ ...matchStage, status: "pending" }),
        totalRevenue: totalRevenue[0]?.total || 0,
        statusBreakdown: stats
      }
    });

  } catch (err) {
    console.error("❌ Error fetching booking stats:", err);
    res.status(500).json({
      success: false,
      message: "Server error while fetching statistics"
    });
  }
};


// 🟢 Get bookings by user ID
export const getBookingsByUser = async (req, res) => {
  console.log('yes');

  try {
    const { userId } = req.params;
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { user: userId };

    if (status) filter.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const bookings = await Booking.find(filter)
      .populate("worker", "name jobTitle phone email image temporaryAddress skills hourlyRate")
      .populate("user", "name email phone address")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    try {
      const contract = await getContract();
      const bookingsWithChainData = await Promise.all(
        bookings.map(async (booking) => {
          if (booking.worker) {
            booking.worker = await mergeBlockchainData(booking.worker, contract);
          }
          return booking;
        })
      );

      const total = await Booking.countDocuments(filter);

      return res.status(200).json({
        success: true,
        count: bookingsWithChainData.length,
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        data: bookingsWithChainData
      });
    } catch (err) {
      console.error("Blockchain fetch error in getBookingsByUser:", err);
      const total = await Booking.countDocuments(filter);
      return res.status(200).json({
        success: true,
        count: bookings.length,
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        data: bookings
      });
    }

  } catch (err) {
    console.error("❌ Error fetching user bookings:", err);
    res.status(500).json({
      success: false,
      message: "Server error while fetching user bookings"
    });
  }
};

// 🔵 Update booking status
export const updateBookingStatus = async (req, res) => {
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


export const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByIdAndUpdate(
      id,
      { paymentStatus: "completed" },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Payment completed successfully",
      data: booking,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};


// export const updateTotalAmount = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { totalAmount } = req.body;

//     if (!totalAmount || totalAmount <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Total amount must be greater than 0",
//       });
//     }

//     const booking = await Booking.findByIdAndUpdate(
//       id,
//       { totalAmount },
//       { new: true }
//     );

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Total amount updated successfully",
//       data: booking,
//     });
//   } catch (error) {
//     console.log("Error updating amount:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };

export const updateTotalAmount = async (req, res) => {
  try {
    const { id } = req.params;
    const { duration, totalAmount } = req.body;
    console.log('hit', duration, totalAmount, id);

    if (!duration || duration <= 0) {
      return res.status(400).json({
        success: false,
        message: "Duration must be greater than 0",
      });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Total amount must be greater than 0",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      id,
      { duration, totalAmount },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Amount & duration updated successfully",
      data: booking,
    });
  } catch (error) {
    console.log("Error updating amount:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪



/**
 * POST /booking/:id/feedback
 * body: { userId, workerId, text }
 * Constraint: only one feedback per booking
 */
export const postFeedback = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { userId, workerId, text } = req.body;

    // Validate
    if (!userId || !workerId || !text) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    // Ensure booking exists and status completed
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
    if (booking.status !== "completed") return res.status(400).json({ success: false, message: "Feedback only allowed when booking is completed" });

    // Prevent multiple feedbacks for same booking
    const existing = await Feedback.findOne({ bookingId });
    if (existing) return res.status(400).json({ success: false, message: "Feedback already submitted for this booking" });

    const feedback = await Feedback.create({ userId, workerId, bookingId, text });
    return res.status(201).json({ success: true, message: "Feedback created", data: feedback });
  } catch (err) {
    console.error("postFeedback error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * POST /booking/:id/complaint
 * body: { userId, workerId, text }
 * Multiple complaints allowed
 */
export const postComplaint = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { userId, workerId, text } = req.body;

    if (!userId || !workerId || !text) return res.status(400).json({ success: false, message: "Missing fields" });

    // Ensure booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });

    const complaint = await Complaint.create({ userId, workerId, bookingId, text });
    return res.status(201).json({ success: true, message: "Complaint submitted", data: complaint });
  } catch (err) {
    console.error("postComplaint error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * POST /booking/:id/rating
 * body: { userId, workerId, rating }
 * Constraint: one rating per booking. Update worker.avgRating & ratingCount
 */
export const postRating = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { userId, workerId, rating } = req.body;
    if (!userId || !workerId || typeof rating === "undefined") return res.status(400).json({ success: false, message: "Missing fields" });

    // Validate rating range
    const r = Number(rating);
    if (isNaN(r) || r < 1 || r > 5) return res.status(400).json({ success: false, message: "Rating must be 1-5" });

    // Ensure booking exists and is completed
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
    if (booking.status !== "completed") return res.status(400).json({ success: false, message: "Rating only allowed when booking is completed" });

    // Check if this booking already rated — we'll keep rating records in a collection? 
    // Simpler approach: check Feedback collection? No.
    // We'll store rating reference inside Booking to prevent duplicate ratings.
    if (booking._ratingGiven) {
      return res.status(400).json({ success: false, message: "This booking already has a rating" });
    }

    // Update worker's avgRating & ratingCount atomically
    const worker = await Worker.findById(workerId);
    if (!worker) return res.status(404).json({ success: false, message: "Worker not found" });

    const prevCount = worker.ratingCount || 0;
    const prevAvg = worker.avgRating || 0;

    const newCount = prevCount + 1;
    const newAvg = ((prevAvg * prevCount) + r) / newCount;

    worker.ratingCount = newCount;
    worker.avgRating = Number(newAvg.toFixed(2));
    await worker.save();

    // Mark booking as rated to prevent duplicates
    booking._ratingGiven = true; // you might need to add this field in schema if you persist it
    // If you prefer persist: booking.rated = true; await booking.save();
    booking.rated = true;
    await booking.save();

    return res.status(200).json({ success: true, message: "Rating saved", updatedWorker: worker });
  } catch (err) {
    console.error("postRating error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};



export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "firstName lastName email phone")
      .populate("worker", "name jobTitle phone hourlyRate")
      .sort({ createdAt: -1 })
      .lean();

    try {
      const contract = await getContract();
      const bookingsWithChainData = await Promise.all(
        bookings.map(async (booking) => {
          if (booking.worker) {
            booking.worker = await mergeBlockchainData(booking.worker, contract);
          }
          return booking;
        })
      );

      return res.json({
        success: true,
        data: bookingsWithChainData,
      });
    } catch (err) {
      console.error("Blockchain fetch error in getAllBookings:", err);
      return res.json({
        success: true,
        data: bookings,
      });
    }

  } catch (err) {
    console.error("Error fetching bookings:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("userId", "firstName lastName email")
      .populate("workerId", "name email")
      .populate("bookingId");

    res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Failed to load complaints"
    });
  }
};
