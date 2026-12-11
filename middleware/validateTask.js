export function validateTask(req, res, next) {
    const body = req.body;
    const allowed = ["title", "description", "isCompleted", "dueDate"];
    const fail = (message) => res.status(400).json({ message });

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return fail("A JSON object is required");
    }
    if (!Object.keys(body).length || Object.keys(body).some(key => !allowed.includes(key))) {
        return fail("Provide only supported task fields");
    }
    if (req.method === "POST" || Object.hasOwn(body, "title")) {
        if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 100) {
            return fail("Title must contain 1 to 100 characters");
        }
    }
    if (Object.hasOwn(body, "description") && typeof body.description !== "string") {
        return fail("Description must be a string");
    }
    if (Object.hasOwn(body, "isCompleted") && typeof body.isCompleted !== "boolean") {
        return fail("isCompleted must be a boolean");
    }
    if (Object.hasOwn(body, "dueDate") && body.dueDate !== null) {
        if (typeof body.dueDate !== "string" || !Number.isFinite(Date.parse(body.dueDate))) {
            return fail("dueDate must be a valid date string or null");
        }
    }
    next();
}
