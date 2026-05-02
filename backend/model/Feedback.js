import mongoose from "mongoose";
const { Schema } = mongoose;

const feedbackSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  workerId: { type: Schema.Types.ObjectId, ref: "Worker", required: true },
  bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true, unique: true }, // one feedback per booking
  text: { type: String, required: true },
}, { timestamps: true });

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;
