const Task = require("../models/taskModel");

// 1. CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// 2. GET ALL TASKS + SEARCH + FILTER + SORT
const getAllTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort } = req.query;

        const filter = {};

        if (status) {
            if (!["Pending", "In Progress", "Completed"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid status value"
                });
            }

            filter.status = status;
        }

        if (priority) {
            if (!["Low", "Medium", "High"].includes(priority)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid priority value"
                });
            }

            filter.priority = priority;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        let sortOption = { createdAt: -1 };

        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        } else if (sort === "latest") {
            sortOption = { createdAt: -1 };
        } else if (sort === "dueDate") {
            sortOption = { dueDate: 1 };
        } else if (sort) {
            return res.status(400).json({
                success: false,
                message: "Invalid sort value"
            });
        }

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// 3. GET SINGLE TASK
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// 4. UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one valid field to update"
            });
        }

        if (updates.title !== undefined &&
            (typeof updates.title !== "string" || !updates.title.trim())) {
            return res.status(400).json({
                success: false,
                message: "Task title cannot be empty"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// 5. DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// 6. TASK STATISTICS
const getTaskStats = async (req, res, next) => {
    try {
        const total = await Task.countDocuments();

        const pending = await Task.countDocuments({
            status: "Pending"
        });

        const inProgress = await Task.countDocuments({
            status: "In Progress"
        });

        const completed = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            success: true,
            data: {
                total,
                pending,
                inProgress,
                completed
            }
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};