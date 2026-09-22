import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    per: String,
    image: String,
    features: [String],
    packages: [{ name: String, detail: String, price: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);