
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

// Create task
router.post("/", createTask);

// Get all tasks
router.get("/", getAllTasks);

// Get task statistics
router.get("/stats", getTaskStats);

// Get single task
router.get("/:id", getTaskById);

// Update task
router.patch("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;
