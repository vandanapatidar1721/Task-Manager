const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// CREATE TASK (ADMIN)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Only admin" });
    }

    const { title, description, assignedTo } = req.body;

    if (!title || !assignedTo) {
      return res.status(400).json({ msg: "Missing fields" });
    }

    const task = new Task({
      title,
      description,
      assignedTo,
      createdBy: req.user.id,
    });

    await task.save();
    res.json(task);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// GET TASKS
router.get("/", auth, async (req, res) => {
  try {
    let tasks;

    if (req.user.role === "admin") {
      tasks = await Task.find()
        .populate("assignedTo", "name")
        .populate("createdBy", "name");
    } else {
      tasks = await Task.find({ assignedTo: req.user.id })
        .populate("assignedTo", "name");
    }

    res.json(tasks);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ✅ COMPLETE TASK (FIXED)
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ msg: "Task not found" });

    if (
      task.assignedTo.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    task.status = "completed"; // 🔥 FORCE COMPLETE
    await task.save();

    res.json(task);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;