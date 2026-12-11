import { Router } from "express";
import mongoose from "mongoose";
import { createTask, getTasks, getTask, updateTask, deleteTask } from "../controllers/taskController.js";
import { validateTask } from "../middleware/validateTask.js";

const router = Router();

router.param("id", (req, res, next, id) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }
    next();
});

router.post("/", validateTask, createTask);
router.get("/", getTasks);
router.get("/:id", getTask);
router.patch("/:id", validateTask, updateTask);
router.delete("/:id", deleteTask);

export default router;
