import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import tripRoutes from "./routes/trip.routes";
import expenseRoutes from "./routes/expense.routes";
import taskRoutes from "./routes/task.routes";
import itineraryRoutes from "./routes/itinerary.routes";
import pollRoutes from "./routes/poll.routes";
import packingRoutes from "./routes/packing.routes";
import destinationRoutes from "./routes/destination.routes";
import userRoutes from "./routes/user.routes";
import weatherRoutes from "./routes/weather.routes";
const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/itineraries", itineraryRoutes);
app.use("/api/polls", pollRoutes);
app.use("/api/packing", packingRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/weather", weatherRoutes);
export default app;