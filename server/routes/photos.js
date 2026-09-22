import { Router } from "express";
import Photo from "../models/Photo.js";

const r = Router();

r.get("/", async (req, res) => {
  const filter = {};
  if (req.query.category && req.query.category !== "all")
    filter.category = req.query.category;
  const photos = await Photo.find(filter).sort({ createdAt: 1 }).limit(200);
  res.json(photos);
});

r.get("/:id", async (req, res) => {
  const photo = await Photo.findById(req.params.id);
  if (!photo) return res.status(404).json({ error: "Not found" });
  res.json(photo);
});

export default r;