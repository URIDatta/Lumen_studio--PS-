import { Router } from "express";
import Booking from "../models/Booking.js";

const r = Router();
const emailOk = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

r.post("/", async (req, res) => {
  const { serviceSlug, packageName, date, slot, name, phone, email, notes } = req.body;
  if (!serviceSlug || !packageName || !date || !slot || !name?.trim() || !phone?.trim() || !emailOk(email || ""))
    return res.status(400).json({ error: "Missing or invalid booking fields" });
  try {
    const booking = await Booking.create({ serviceSlug, packageName, date, slot, name, phone, email, notes });
    res.status(201).json({ ref: booking.ref, booking });
  } catch (e) {
    res.status(500).json({ error: "Could not save booking" });
  }
});

r.get("/slots", async (req, res) => {
  const { date, serviceSlug } = req.query;
  if (!date) return res.status(400).json({ error: "date required" });
  const taken = await Booking.find({ date }).distinct("slot");
  const all = serviceSlug === "weddings" ? ["09:00", "10:30"] : ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
  res.json(all.map((s) => ({ slot: s, available: !taken.includes(s) })));
});

export default r;