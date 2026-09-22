import mongoose from "mongoose";

const photoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["portraits", "weddings", "events", "commercial", "product", "prewed"],
      required: true,
    },
    image: { type: String, required: true },   // hotlink or /uploads/ path
    featured: { type: Boolean, default: false },
    tall: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Photo", photoSchema);