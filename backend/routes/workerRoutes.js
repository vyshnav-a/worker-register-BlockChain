import express from "express";
import {
  //   createWorker,
  getWorkers,
  getWorkerById,
  updateWorker,
  deleteWorker,
  getWorkerByLoginId,
  getVerifiedWorkers,
  uploadPCC,
  registerWorker,
  getRequest,
  updateBookingStatusbyWorker,
  getWorkerPayments,
  updateWorkerProfile,
  getWorkerProfile,
  getfeedback,
  getWorkersall,
  getWorkerComplaints,
  replyToComplaint,
} from "../controllers/workerController.js";
// import { registerWorker } from "../controllers/workerController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Routes
// router.post("/", upload.single("image"), registerWorker); // Create new worker
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "aadhaarImage", maxCount: 1 }
  ]),
  registerWorker
);
router.get("/", getWorkers); // Get all workers
router.get("/all",getWorkersall)
router.get("/:id", getWorkerById); // Get single worker by ID
router.put("/:id", updateWorker); // Update worker by ID
router.delete("/:id", deleteWorker); // Delete worker by ID
router.get("/home/:id", getWorkerByLoginId);
router.get("/verified", getVerifiedWorkers);
router.put("/:id/pcc", upload.single("image"), uploadPCC);
router.get("/request/:id", getRequest);
router.put("/:id/status/update",updateBookingStatusbyWorker)
router.get("/:workerId/payments", getWorkerPayments);
router.put("/:id/update", upload.single("image"), updateWorkerProfile);
router.get("/profile/:workerId",getWorkerProfile)
router.get("/feedback/:workerId",getfeedback)
router.get("/complaints/:workerId",getWorkerComplaints)
router.put("/complaints/reply/:complaintId",replyToComplaint)

export default router;
