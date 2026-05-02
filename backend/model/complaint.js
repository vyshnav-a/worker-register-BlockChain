import mongoose from "mongoose";
const { Schema } = mongoose;

const complaintSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  workerId: { type: Schema.Types.ObjectId, ref: "Worker", required: true },
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
  text: { type: String, required: true },
  reply: {
    text: { type: String, default: "" },
    dateReplied: { type: Date }
  }
}, { timestamps: true });

const Complaint = mongoose.model("Complaint", complaintSchema);
export default Complaint;
