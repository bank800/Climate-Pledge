import { Router } from "express";
import { savePledge, getPledges } from "./storage";

const router = Router();

router.get("/pledges", (req, res) => {
  const pledges = getPledges();
  res.json(pledges);
});

router.post("/pledge", (req, res) => {
  const { name, action } = req.body;
  if (!name || !action) {
    return res.status(400).json({ error: "Name and action are required" });
  }
  const newPledge = savePledge(name, action);
  res.status(201).json(newPledge);
});

export default router;
