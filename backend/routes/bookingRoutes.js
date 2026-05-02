
import express from "express";
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  getBookingStats,
  getBookingsByUser,
  updatePaymentStatus,
  updateTotalAmount,
  postFeedback,
  postComplaint,
  postRating,
  getAllBookings,
  getAllComplaints
} from "../controllers/bookingController.js";

const router = express.Router();

// STATIC ROUTES FIRST (safe)
router.get("/all", getAllBookings);
router.get("/stats", getBookingStats);
router.get("/user/:userId", getBookingsByUser);
router.get("/complaints", getAllComplaints);

// CREATE
router.post("/", createBooking);

// GET ALL (normal)
router.get("/", getBookings);

// BOOKING OPERATIONS
router.put("/:id/status", updateBookingStatus);
router.put("/:id/payment", updatePaymentStatus);
router.put("/:id/amount", updateTotalAmount);

// FEEDBACK / COMPLAINT / RATING
router.post("/:id/feedback", postFeedback);
router.post("/:id/complaint", postComplaint);
router.post("/:id/rating", postRating);

// DELETE
router.delete("/:id", deleteBooking);

// LAST → DYNAMIC ROUTE
router.get("/:id", getBookingById);

export default router;
