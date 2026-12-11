export function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON" });
    }
    if (err.type === "entity.too.large") {
        return res.status(413).json({ message: "Request body too large" });
    }
    if (err.name === "ValidationError" || err.name === "CastError") {
        return res.status(400).json({ message: "Invalid task data" });
    }
    console.error(err.name);
    res.status(500).json({ message: "Internal Server Error" });
}
