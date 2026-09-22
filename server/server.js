import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import photos from "./routes/photos.js";
import services from "./routes/services.js";
import bookings from "./routes/bookings.js";
import chat from "./routes/chat.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_q, res) => res.json({ ok: true }));
app.use("/api/photos", photos);
app.use("/api/services", services);
app.use("/api/bookings", bookings);
app.use("/api/chat", chat);

app.use((err, _q, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() =>
  app.listen(PORT, () => console.log(`✦ API ready on http://localhost:${PORT}`))
);