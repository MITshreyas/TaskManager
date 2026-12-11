import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use("/api/tasks", taskRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use(errorHandler);

try {
    mongoose.set("bufferCommands", false);
    await connectDB();
    const port = process.env.PORT || 3000;
    app.listen(port, "127.0.0.1", () => console.log(`API running at http://localhost:${port}`));
} catch (error) {
    console.error("Database startup failed. Check Atlas configuration.");
    process.exitCode = 1;
}
