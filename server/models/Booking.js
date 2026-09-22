import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    serviceSlug: { type: String, required: true },
    packageName: { type: String, required: true },
    date: { type: String, required: true },
    slot: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    notes: { type: String, default: "" },
    ref: { type: String, unique: true },
    status: { type: String, enum: ["pending", "confirmed"], default: "pending" },
  },
  { timestamps: true }
);

bookingSchema.pre("save", function (next) {
  if (!this.ref) this.ref = "LS-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  next();
});

export default mongoose.model("Booking", bookingSchema);