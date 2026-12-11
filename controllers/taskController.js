import Task from "../models/Task.js";

export async function createTask(req, res) {
    const task = await Task.create(req.body);
    res.location(`/api/tasks/${task.id}`).status(201).json(task);
}

export async function getTasks(req, res) {
    const filter = {};
    if (req.query.completed !== undefined) {
        if (!["true", "false"].includes(req.query.completed)) {
            return res.status(400).json({ message: "completed must be true or false" });
        }
        filter.isCompleted = req.query.completed === "true";
    }
    res.json(await Task.find(filter).sort({ createdAt: -1 }));
}

export async function getTask(req, res) {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
}

export async function updateTask(req, res) {
    const task = await Task.findByIdAndUpdate(req.params.id, { $set: req.body }, {
        new: true,
        runValidators: true
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
}

export async function deleteTask(req, res) {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.status(204).end();
}
