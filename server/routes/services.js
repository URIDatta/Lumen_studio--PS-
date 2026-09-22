import { Router } from "express";
import Service from "../models/Service.js";

const r = Router();

r.get("/", async (_q, res) => res.json(await Service.find()));
r.get("/:slug", async (req, res) => {
  const s = await Service.findOne({ slug: req.params.slug });
  if (!s) return res.status(404).json({ error: "Not found" });
  res.json(s);
});

export default r;