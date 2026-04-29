const express = require("express");
const router = express.Router();

const Request = require("../models/Request");

// CREATE REQUEST
router.post("/", async (req, res) => {
  const request = await Request.create(req.body);

  const io = req.app.get("io");
  io.emit("newRequest", request);

  res.json(request);
});

// ACCEPT REQUEST
router.post("/accept/:id", async (req, res) => {
  const request = await Request.findById(req.params.id);

  if (request.status !== "pending") {
    return res.json({ message: "Already taken" });
  }

  request.status = "assigned";
  request.assignedTo = req.body.userId;

  await request.save();

  const io = req.app.get("io");
  io.emit("requestAccepted", request);

  res.json(request);
});

module.exports = router; // ✅ VERY IMPORTANT