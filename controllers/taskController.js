
const Task = require("../models/taskModel");

// 1. Create a new task
const createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 2. Get all tasks with Search, Filter and Sort
const getAllTasks = async (req, res) => {
    try {
        const { search, status, priority, sort } = req.query;

        let filter = {};

        // Search by title
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Filter by status
        if (status) {
            filter.status = status;
        }

        // Filter by priority
        if (priority) {
            filter.priority = priority;
        }

        // Sort tasks
        let sortOption = {};

        if (sort === "oldest") {
            sortOption.createdAt = 1;
        } else if (sort === "dueDate") {
            sortOption.dueDate = 1;
        } else {
            sortOption.createdAt = -1;
        }

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. Get a single task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({ task });

    } catch (error) {
        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};

// 4. Update a task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 5. Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};

// 6. Get task statistics
const getTaskStats = async (req, res) => {
    try {
        const [
            totalTasks,
            pendingTasks,
            inProgressTasks,
            completedTasks,
            lowPriority,
            mediumPriority,
            highPriority
        ] = await Promise.all([
            Task.countDocuments(),
            Task.countDocuments({ status: "Pending" }),
            Task.countDocuments({ status: "In Progress" }),
            Task.countDocuments({ status: "Completed" }),
            Task.countDocuments({ priority: "Low" }),
            Task.countDocuments({ priority: "Medium" }),
            Task.countDocuments({ priority: "High" })
        ]);

        res.status(200).json({
            totalTasks,
            status: {
                pending: pendingTasks,
                inProgress: inProgressTasks,
                completed: completedTasks
            },
            priority: {
                low: lowPriority,
                medium: mediumPriority,
                high: highPriority
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Export all controller functions
module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};
