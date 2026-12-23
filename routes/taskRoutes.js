const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// Create a new task
router.post("/", createTask);

// Get all tasks and apply filters
router.get("/", getAllTasks);

// Get task statistics
router.get("/stats", getTaskStats);

// Get a single task
router.get("/:id", getTaskById);

// Update a task
router.patch("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;